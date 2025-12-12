"use client"

import React from 'react'
import dynamic from 'next/dynamic'
const ChatClient = dynamic(() =>
    import("./chatClient"),
    { ssr: false }
)

const Page = () => {
    return (
        <main>
            <h1>Chat</h1>
            <ChatClient />
        </main>
    )
}

export default Page