"use client"

import React, { useEffect, useRef, useState } from 'react'

interface DisplayMessage {
    room: string;
    message: string;
}

const RECONNECT_INTERVAL = 3000;

const Page = () => {

    const [msg, setMsg] = useState<DisplayMessage[]>([]);
    const [input, setInput] = useState('');

    const wsRef = useRef<WebSocket | null>(null);

    const setUpWebSocket = () => {
        const ws = new WebSocket("ws://localhost:8080");
        wsRef.current = ws;

        ws.onopen = () => {
            console.log('WebSocket connection successfully opened');
        }

        ws.onclose = (event) => {
            console.log(`WebSocket connection closed. Code: ${event.code}, Reason: ${event.reason}`);

            if (!event.wasClean) {
                console.log(`Attempting to reconnect in ${RECONNECT_INTERVAL / 1000} seconds...`);

                setTimeout(() => {
                    setUpWebSocket();
                }, RECONNECT_INTERVAL);
            }
        }

        ws.onmessage = (event: MessageEvent) => {

            try {
                const serverData = JSON.parse(event.data) as DisplayMessage;
                setMsg(prevMsg => [...prevMsg, serverData]);

            } catch (error) {
                console.error("Error parsing from server", error);

            }
        }

        ws.onerror = (e) => console.error('ws error: ', e);
    }

    useEffect(() => {
        setUpWebSocket();

        return () => {
            wsRef.current?.close(1000, 'Component Unmount');
        }
    }, []);

    const sendMsg = (e: React.FormEvent) => {
        e.preventDefault();

        if (!input.trim() || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
            return;
        }

        const messageToSend: DisplayMessage = {
            room: "Orange",
            message: input.trim()
        };

        wsRef.current.send(JSON.stringify(messageToSend));

        setMsg(prev => [...prev, messageToSend]);
        setInput('');
    }

    return (
        <div>
            <h2>Live Chat</h2>
            <div>
                {msg.map((m, index) => (
                    <p key={index}>
                        <strong>{m.room}</strong>
                        {m.message}
                    </p>
                ))}
            </div>
            <form onSubmit={sendMsg}>
                <input type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='Type your msg...'
                    disabled={wsRef.current?.readyState !== WebSocket.OPEN}
                />

                <button type='submit'
                    disabled={wsRef.current?.readyState !== WebSocket.OPEN}
                >Send</button>
            </form>
        </div>
    )
}

export default Page