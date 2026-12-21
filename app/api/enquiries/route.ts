import { NextResponse, type NextRequest } from 'next/server';
import { enquirySchema } from '@/lib/enquiry';
import { getDb } from '@/lib/mongodb';
import { sendEnquiryEmail } from '@/lib/mail';

export const runtime = 'nodejs';

// Simple in-memory rate limit: 5 enquiries per IP per 10 minutes.
// (Per server instance; good enough to stop casual spam.)
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (limited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please wait a few minutes.' }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message || 'Please check the form.';
    return NextResponse.json({ error: first }, { status: 400 });
  }

  const { website_hp, ...enquiry } = parsed.data;
  // Bots fill the hidden field: pretend success, store nothing.
  if (website_hp) return NextResponse.json({ ok: true });

  try {
    const db = await getDb();
    const doc = {
      ...enquiry,
      status: 'new' as const,
      createdAt: new Date(),
      ip,
      userAgent: req.headers.get('user-agent') || '',
    };
    const { insertedId } = await db.collection('enquiries').insertOne(doc);

    if (enquiry.updates) {
      await db
        .collection('subscribers')
        .updateOne(
          { email: enquiry.email.toLowerCase() },
          { $setOnInsert: { email: enquiry.email.toLowerCase(), name: enquiry.name, createdAt: new Date(), source: 'contact-form' } },
          { upsert: true }
        );
    }

    let emailed = false;
    try {
      emailed = await sendEnquiryEmail(enquiry);
    } catch (err) {
      console.error('[enquiries] email failed', err);
    }
    await db.collection('enquiries').updateOne({ _id: insertedId }, { $set: { emailed } });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[enquiries] failed to save', err);
    return NextResponse.json({ error: "We couldn't send your enquiry right now." }, { status: 500 });
  }
}
