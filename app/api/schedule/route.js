export async function POST(request) {
  try {
    const body = await request.json();
    const required = ['name','email','address','date','time','wasteType','quantity'];
    const missing = required.filter((k) => !body?.[k]);
    if (missing.length) {
      return Response.json({ error: `Missing fields: ${missing.join(', ')}` }, { status: 400 });
    }

    // Simulated persistence. In production, save to DB or queue.
    const ref = Math.random().toString(36).slice(2,8).toUpperCase();

    return Response.json({
      ok: true,
      reference: ref,
      message: `Pickup scheduled. Reference #${ref}`,
      received: body,
    });
  } catch (err) {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
}
