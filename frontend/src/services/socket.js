import { io } from 'socket.io-client';
import { getBackendUrl } from './config';

const backendUrl = getBackendUrl();

export const socket = io(backendUrl, {
  autoConnect: true,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  transports: ['websocket', 'polling']
});

export function reconnectSocket(newUrl) {
  const targetUrl = newUrl ? newUrl.trim().replace(/\/+$/, '').replace(/\/api$/, '') : getBackendUrl();
  socket.disconnect();
  socket.io.uri = targetUrl;
  socket.connect();
}
