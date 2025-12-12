"use client";

import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001";

let socket: Socket | null = null;

const getSocket = () => {
    if (!socket) {
        socket = io(SOCKET_URL, {
            autoConnect: false,
        });
    }
    return socket;
}

export const useSocket: any = () => {
    const socketRef = useRef<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const s = getSocket();
        socketRef.current = s;

        const onConnect = () => { setIsConnected(true); };
        const onDisconnect = () => { setIsConnected(false); };

        s.on('connect', onConnect);
        s.on('disconnect', onDisconnect);

        if (!s.connected) s.connect();

        return () => {
            s.off('connect', onConnect);
            s.off('disconnect', onDisconnect);
        };
    }, []);

    const emit = (e: string, ...args: any[]) => {
        socketRef.current?.emit(e, ...args);
    }

    const on = (e: string, cb: (...args: any[]) => void) => {
        socketRef.current?.on(e, cb);
        return () => socketRef.current?.off(e, cb);
    }

    return { socket: socketRef.current, isConnected, emit, on };
}