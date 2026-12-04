export default {
  async fetch() {
    return new Response(
      `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Hello World</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <br>
    <h3>This text is showing updates are working</h3>
  </body>
</html>`,
      { headers: { "content-type": "text/html; charset=utf-8" } },
    );
  },
};
