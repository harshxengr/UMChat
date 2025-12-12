"use client"

import { useSocket } from '@/hooks/useSocket'
import React, { useEffect, useState } from 'react'

const chatClient = () => {
    const { emit, on, isConnected } = useSocket();
    const [messages, setMessages] = useState<string[]>([]);
    const [text, setText] = useState("");

    useEffect(() => {
        const off = on("chat message", (msg: string) => {
            setMessages((m) => [...m, msg]);
        });

        return () => off();
    }, [on]);

    function send() {
        if (!text) return;
        emit("chat message", text);
        setText("");
    }

    return (
        <div>
            <div>Socket status: {isConnected ? "connected" : "disconnected"}</div>

            <ul>
                {messages.map((m, i) => (
                    <li key={i}>{m}</li>
                ))}
            </ul>

            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type message..."
            />
            <button onClick={send}>Send</button>
        </div>
    )
}

export default chatClient