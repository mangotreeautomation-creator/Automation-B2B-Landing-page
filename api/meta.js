export default function handler(req, res) {
  const rawHost = req.headers['x-forwarded-host'] || req.headers.host || 'automation-b2-b-landing-page.vercel.app';
  const host = Array.isArray(rawHost) ? rawHost[0] : rawHost;
  const origin = `https://${host}`;
  const ogImage = `${origin}/og-image.jpg`;

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#1E3A2F" />
    <meta name="robots" content="index, follow, max-image-preview:large" />

    <title>Agiloai | Free Live AI Workshop by Sandeep Singh</title>
    <meta name="description" content="Join 2x Founder &amp; Gen AI Evangelist Sandeep Singh's Free 2.5-Hour Live AI Business Workshop this Sunday. Learn AI-first product strategy &amp; self-running workflows." />
    <link rel="canonical" href="${origin}/" />

    <!-- Meta / Open Graph Tags -->
    <meta property="fb:app_id" content="2628213627692290" />
    <meta property="og:url" content="${origin}/" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Agiloai" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="Free Live AI Workshop: Automate Daily Business Operations — Agiloai" />
    <meta property="og:description" content="Running a ₹1Cr+ business and handling everything manually? Join 2x Founder Sandeep Singh ($1M+ Revenue · SaaS &amp; Gen AI Leader) this Sunday (10:00 AM IST) for a Free 2.5-Hour Live Workshop." />

    <!-- Explicit OG Image Tags -->
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:url" content="${ogImage}" />
    <meta property="og:image:secure_url" content="${ogImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Agiloai — Live Implementation Workshop by Sandeep Singh" />

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Free Live AI Workshop: Automate Daily Business Operations — Agiloai" />
    <meta name="twitter:description" content="Running a ₹1Cr+ business and handling everything manually? Join 2x Founder Sandeep Singh ($1M+ Revenue · SaaS &amp; Gen AI Leader) this Sunday (10:00 AM IST) for a Free 2.5-Hour Live Workshop." />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="Agiloai — Live Implementation Workshop by Sandeep Singh" />
  </head>
  <body>
    <main>
      <h1>Free Live AI Workshop: Automate Daily Business Operations — Agiloai</h1>
      <p>Join 2x Founder Sandeep Singh ($1M+ Revenue · SaaS &amp; Gen AI Leader) this Sunday (10:00 AM - 12:30 PM IST).</p>
    </main>
  </body>
</html>`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Accept-Ranges', 'none');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.end(html);
}
