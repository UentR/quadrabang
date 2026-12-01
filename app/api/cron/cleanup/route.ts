// app/api/cron/cleanup/route.ts
import { NextResponse } from 'next/server';
import admin from 'firebase-admin';

// Paramètres de nettoyage automatique
const MAX_ROOM_AGE_MS = 48 * 60 * 60 * 1000; // Supprime tout salon de plus de 48h
const MAX_ROOMS_KEPT = 200;                  // Garde au max les 200 salons les plus récents
const MAX_TOTAL_BYTES = 50 * 1024 * 1024;    // Plafond dur à 50 Mo (5 % du quota Spark)

function getAdminDb() {
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
      databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
    });
  }
  return admin.database();
}

export async function GET(request: Request) {
  // Sécurité : seul Vercel Cron (ou vous avec le secret) peut lancer le ménage
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const db = getAdminDb();
    const roomsRef = db.ref('rooms');
    const snapshot = await roomsRef.orderByChild('createdAt').once('value');

    if (!snapshot.exists()) {
      return NextResponse.json({ deleted: 0, remaining: 0, totalBytes: 0 });
    }

    const now = Date.now();
    const rooms: { code: string; createdAt: number; sizeBytes: number }[] = [];

    snapshot.forEach((child) => {
      const val = child.val();
      const sizeBytes = Buffer.byteLength(JSON.stringify(val), 'utf8');
      rooms.push({
        code: child.key as string,
        createdAt: typeof val?.createdAt === 'number' ? val.createdAt : 0,
        sizeBytes,
      });
    });

    // Tri du plus ancien au plus récent
    rooms.sort((a, b) => a.createdAt - b.createdAt);

    const updates: Record<string, null> = {};
    const kept: typeof rooms = [];
    let totalBytes = 0;

    // Passe 1 : supprimer les salons expirés (> 48h) ou anciens sans createdAt
    for (const room of rooms) {
      if (now - room.createdAt > MAX_ROOM_AGE_MS) {
        updates[room.code] = null;
      } else {
        kept.push(room);
        totalBytes += room.sizeBytes;
      }
    }

    // Passe 2 : si on dépasse le plafond (nb de salons ou taille), purger les plus anciens
    let index = 0;
    while (
      index < kept.length &&
      (kept.length - index > MAX_ROOMS_KEPT || totalBytes > MAX_TOTAL_BYTES)
    ) {
      updates[kept[index].code] = null;
      totalBytes -= kept[index].sizeBytes;
      index++;
    }

    const deletedCount = Object.keys(updates).length;
    if (deletedCount > 0) {
      await roomsRef.update(updates);
    }

    return NextResponse.json({
      deleted: deletedCount,
      remaining: kept.length - index,
      remainingBytes: totalBytes,
    });
  } catch (error) {
    console.error('Cleanup error:', error);
    return NextResponse.json({ error: 'Cleanup failed' }, { status: 500 });
  }
}