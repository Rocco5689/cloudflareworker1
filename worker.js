export default {
  async scheduled(controller) {
    console.log({
      message: "Cron trigger fired",
      cron: controller.cron,
      scheduledTime: new Date(controller.scheduledTime).toISOString(),
      actualTime: new Date().toISOString(),
      type: controller.type,
    });
  },

  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/") {
      return env.ASSETS.fetch(request);
    }

    return new Response(
      `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hello World</title>
    <style>
      :root {
        color-scheme: dark;
        --ink: #f4f7fb;
        --muted: rgba(244, 247, 251, 0.78);
      }
      * { box-sizing: border-box; }
      html, body { margin: 0; min-height: 100%; }
      body {
        font-family: "Segoe UI", Helvetica, Arial, sans-serif;
        color: var(--ink);
        background: #0c1218 center / cover no-repeat url("/f22.jpg");
      }
      main {
        min-height: 100vh;
        display: flex;
        align-items: flex-end;
        padding: 8vh 8vw;
        background: linear-gradient(180deg, rgba(8, 12, 18, 0.15), rgba(8, 12, 18, 0.72));
      }
      h1 {
        margin: 0 0 0.4rem;
        font-size: clamp(2.5rem, 6vw, 4.5rem);
        font-weight: 600;
        letter-spacing: -0.03em;
      }
      p {
        margin: 0;
        max-width: 36rem;
        font-size: 1.05rem;
        line-height: 1.5;
        color: var(--muted);
      }
    </style>
  </head>
  <body>
    <main>
      <div>
        <h1>### PREVIEW SITE ###</h1>
        <h1>PREVIEW THE F22 RAPTOR, VICIOUS AIR DOMINATION </h1>
        <p>${env.ENVIRONMENT ?? "production"}</p>
      </div>
    </main>
  </body>
</html>`,
      { headers: { "content-type": "text/html; charset=utf-8" } },
    );
  },
};
