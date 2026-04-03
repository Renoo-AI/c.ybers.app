import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const angularApp = new AngularNodeAppEngine();

// Socket.io Logic
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join_room', (roomId) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room ${roomId}`);
    // Notify room that a pair is established if there are 2+ people
    const room = io.sockets.adapter.rooms.get(roomId);
    if (room && room.size >= 2) {
      io.to(roomId).emit('paired', { sessionId: roomId });
    }
  });

  socket.on('request_hint', (data) => {
    console.log(`Hint request for level ${data.levelId} in room ${data.sessionId}`);
    socket.to(data.sessionId).emit('hint_request', data.levelId);
  });

  socket.on('solve_level', (data) => {
    console.log(`Level ${data.levelId} solved in room ${data.sessionId}`);
    socket.to(data.sessionId).emit('level_solved', data.levelId);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  httpServer.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
