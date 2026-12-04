import { createServer } from 'node:http';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';
import sirv from 'sirv';

const port = Number(process.env.PORT ?? 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`PORT must be an integer between 1 and 65535; received "${process.env.PORT}".`);
}

const serve = sirv(fileURLToPath(new URL('./dist/', import.meta.url)), {
  etag: true,
  single: true,
});

const server = createServer((request, response) => {
  serve(request, response, () => {
    response.writeHead(404);
    response.end('Not found');
  });
});

server.listen(port, '0.0.0.0', () => {
  process.stdout.write(`Frontend production server listening on 0.0.0.0:${port}\n`);
});
