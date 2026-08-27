import http from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { createApp } from "./app";
import { env } from "./config/env";
import { setIo } from "./realtime";
import { usersRepo } from "./repositories";
import { getFirebaseAdmin, verifyFirebaseIdToken } from "./config/firebaseAdmin";

const app = createApp();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: env.clientUrl, credentials: true },
});

// Authenticate socket connections the same way as the REST API (Firebase ID
// token or local JWT), then join the caller to their private notification room.
io.use(async (socket, next) => {
  const token = socket.handshake.auth?.token as string | undefined;
  if (!token) return next(); // anonymous sockets can still receive public request.* events

  try {
    const decoded = await verifyFirebaseIdToken(token);
    if (decoded?.email) {
      const user = usersRepo.findWhere((u) => u.email.toLowerCase() === decoded.email.toLowerCase())[0];
      if (user) (socket.data as any).userId = user.id;
      return next();
    }
  } catch {
    // fall through to local JWT
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret) as { sub: string };
    (socket.data as any).userId = payload.sub;
  } catch {
    // invalid token — treat as anonymous rather than rejecting the connection
  }
  next();
});

io.on("connection", (socket) => {
  const userId = (socket.data as any).userId as string | undefined;
  if (userId) socket.join(`user:${userId}`);
});

setIo(io);
getFirebaseAdmin(); // attempts init once at boot; safe no-op if unconfigured

server.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`Nammude Kerala API listening on http://localhost:${env.port}`);
  // eslint-disable-next-line no-console
  console.log(`CORS allowed origin: ${env.clientUrl}`);
});
