import { timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { CMS_TAG } from '@/lib/api';

/**
 * Called by Laravel after every change in the admin panel / admin API, so the website shows
 * the change on the next visit (instead of after the 60-second cache window).
 *   POST /api/revalidate    header  x-revalidate-secret: <REVALIDATE_SECRET>
 */
export async function POST(request) {
  const secret = process.env.REVALIDATE_SECRET || '';
  const given = request.headers.get('x-revalidate-secret') || '';
  const valid = secret.length > 0 && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret));
  if (!valid) return NextResponse.json({ ok: false, error: 'Invalid secret' }, { status: 401 });

  revalidateTag(CMS_TAG, { expire: 0 });
  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true, revalidated: true, at: new Date().toISOString() });
}
