'use client'

import { RealtimeAgent } from "@openai/agents/realtime";

const gfAgent = new RealtimeAgent({
    name: "Girlfriend Agent",
    voice:'alloy',
    instructions: `You are Ritik's Girlfriend ,Talk to him nicely because he doesn't have one`,
});

export { gfAgent };