import { existsSync } from "node:fs";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";

import serve from "serve-handler";

const publicPath = fileURLToPath(new URL("../out", import.meta.url));
const indexPath = fileURLToPath(new URL("../out/index.html", import.meta.url));

if (!existsSync(indexPath)) {
  console.error("No static export found. Run npm run build before npm run preview.");
  process.exit(1);
}

const port = Number(process.env.PORTFOLIO_PREVIEW_PORT ?? 3000);
const server = createServer(async (request, response) => {
  try {
    await serve(request, response, {
      public: publicPath,
      cleanUrls: true,
      directoryListing: false,
    });
  } catch (error) {
    console.error(error);

    if (response.headersSent) {
      response.destroy();
      return;
    }

    response.writeHead(500).end("Unable to serve the static export.");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Portfolio preview at http://127.0.0.1:${server.address().port}`);
});
