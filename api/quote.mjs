// Receives the homepage quote form and forwards it to the CRM.
// Set QUOTE_WEBHOOK_URL in Vercel (e.g. a GoHighLevel inbound webhook or Zapier hook).
// Until it is set, the form tells visitors to call instead, so no request is silently lost.

const fields = ["name", "phone", "email", "from", "to", "date", "moveType", "details"];

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).end();
  }
  const body = typeof request.body === "string" ? JSON.parse(request.body || "{}") : request.body || {};
  if (body.company) return response.status(200).json({ ok: true }); // honeypot: bots fill hidden fields

  const lead = Object.fromEntries(fields.map((f) => [f, String(body[f] ?? "").trim().slice(0, 2000)]));
  if (!lead.name || !lead.phone || !lead.from || !lead.to) {
    return response.status(400).json({ error: "Please add your name, phone and where you're moving from and to." });
  }

  const hook = process.env.QUOTE_WEBHOOK_URL;
  if (!hook) return response.status(503).json({ error: "Online quotes aren't connected yet." });

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, source: "mullins-moving.com homepage quote form", submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return response.status(200).json({ ok: true });
  } catch {
    return response.status(502).json({ error: "We couldn't send your request." });
  }
}
