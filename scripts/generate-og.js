const puppeteer = require('puppeteer');
const path = require('path');

async function generateOG() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630 });

  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        width: 1200px; height: 630px; overflow: hidden;
        background: #000;
        font-family: Georgia, serif;
        display: flex; align-items: center; justify-content: center;
      }
      .bg {
        position: absolute; inset: 0;
        background: radial-gradient(ellipse 70% 70% at 50% 50%, #0A1628 0%, #000 100%);
      }
      .glow {
        position: absolute; inset: 0;
        background: radial-gradient(ellipse 50% 40% at 50% 45%, rgba(26,58,110,0.35) 0%, transparent 70%);
      }
      .content {
        position: relative; z-index: 10;
        text-align: center; width: 100%;
        padding: 0 80px;
      }
      .eyebrow {
        font-size: 11px; letter-spacing: 6px;
        color: rgba(255,255,255,0.35);
        text-transform: uppercase; margin-bottom: 20px;
      }
      .divider {
        width: 800px; height: 0.5px; margin: 0 auto 40px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
      }
      .headline {
        font-size: 64px; font-weight: 400; line-height: 1.2;
        color: rgba(255,255,255,0.95);
        margin-bottom: 4px;
      }
      .headline.muted { color: rgba(255,255,255,0.5); margin-bottom: 0; }
      .divider2 {
        width: 800px; height: 0.5px; margin: 32px auto 24px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
      }
      .tagline {
        font-size: 12px; letter-spacing: 4px;
        color: rgba(255,255,255,0.45); text-transform: uppercase;
      }
      .corner {
        position: absolute; width: 32px; height: 32px;
        border-color: rgba(255,255,255,0.15); border-style: solid;
      }
      .tl { top: 48px; left: 48px; border-width: 1px 0 0 1px; }
      .tr { top: 48px; right: 48px; border-width: 1px 1px 0 0; }
      .bl { bottom: 48px; left: 48px; border-width: 0 0 1px 1px; }
      .br { bottom: 48px; right: 48px; border-width: 0 1px 1px 0; }
    </style>
    </head>
    <body>
      <div class="bg"></div>
      <div class="glow"></div>
      <div class="corner tl"></div>
      <div class="corner tr"></div>
      <div class="corner bl"></div>
      <div class="corner br"></div>
      <div class="content">
        <p class="eyebrow">JTM IT &amp; Business Analytics</p>
        <div class="divider"></div>
        <p class="headline">Una plataforma.</p>
        <p class="headline">Toda tu operación.</p>
        <p class="headline muted">En tiempo real.</p>
        <div class="divider2"></div>
        <p class="tagline">Sistema operativo para empresas latinoamericanas</p>
      </div>
    </body>
    </html>
  `);

  await page.screenshot({
    path: path.join(__dirname, '../public/og-image.jpg'),
    type: 'jpeg',
    quality: 95
  });

  await browser.close();
  console.log('og-image.jpg generado en public/');
}

generateOG();
