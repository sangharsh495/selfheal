/**
 * Standalone server entry point for deployment (e.g. Render).
 * Starts the HTTP server on the PORT env var or 3000.
 */
import { createHttpServer } from './src/server/httpServer.js';

const port = process.env.PORT || 3000;
const { server } = createHttpServer(port);

server.listen(port, () => {
  console.log(`SelfHeal API running on port ${port}`);
});
