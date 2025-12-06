import { io } from "socket.io-client";
import server from "./backendServer";

const socket = io(server, {
    transports: ["websocket"],
    withCredentials: true,
    forceNew: true,
    reconnection: true,
    rejectUnauthorized: false,
});

export default socket;