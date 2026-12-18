import nodemailer from "nodemailer";

// Brief form -> Gmail. Set these in Vercel (Project → Settings → Environment Variables):
//   GMAIL_USER          the Gmail address that sends (and receives, unless BRIEF_TO is set)
//   GMAIL_APP_PASSWORD  a Google "App password" for that account (not the normal password)
//   BRIEF_TO            optional: where briefs land (comma-separated for several)
export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return Response.json({ ok: false, error: "not-configured" }, { status: 500 });

  let body: { lines?: unknown; name?: unknown; phone?: unknown; lang?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  if (body.website) return Response.json({ ok: true }); // honeypot: bots fill it, people never see it

  const lines = Array.isArray(body.lines)
    ? body.lines.filter((l): l is [string, string] => Array.isArray(l) && l.length === 2).slice(0, 20)
        .map(([k, v]) => [String(k).slice(0, 60), String(v).slice(0, 2000)] as const)
    : [];
  const name = String(body.name ?? "").slice(0, 120).trim();
  const phone = String(body.phone ?? "").slice(0, 40).trim();
  if (!name || !phone) return Response.json({ ok: false }, { status: 400 });

  const text = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
  const rows = lines
    .map(([k, v]) => `<tr><td style="padding:8px 16px 8px 0;color:#6e6e6e;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:8px 0;color:#141414">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;max-width:560px">
<p style="margin:0 0 4px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#bf000a">New brief — acd website</p>
<h2 style="margin:0 0 18px;font-weight:400;color:#141414">${esc(name)}</h2>
<table style="border-collapse:collapse">${rows}</table>
<p style="margin:22px 0 0"><a href="https://wa.me/${phone.replace(/\D/g, "").replace(/^0/, "20")}" style="color:#bf000a">WhatsApp ${esc(phone)}</a></p>
</div>`;

  try {
    const t = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await t.sendMail({
      from: `"ACD Website" <${user}>`,
      to: process.env.BRIEF_TO || user,
      subject: `New brief: ${name}${body.lang === "ar" ? " (AR)" : ""}`,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "send-failed" }, { status: 502 });
  }
}
