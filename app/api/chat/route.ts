import { NextResponse, type NextRequest } from 'next/server'
import { openrouter, CHAT_MODEL, SYSTEM_MESSAGE } from '@/lib/openrouter'
import type { ChatMessage } from '@/types'

export async function POST(request: NextRequest) {
  const { messages } = (await request.json()) as { messages: ChatMessage[] }

  try{
    const completion = await openrouter.chat.completions.create({
    model: CHAT_MODEL,
    messages: [SYSTEM_MESSAGE, ...messages],
    stream: false,
  })

  const reply = completion.choices[0]?.message?.content ?? 'Sorry, I could not generate a response.'

  return Response.json({ reply })
  }catch(error){
    console.log("Error in generating res.....", error)
    return NextResponse.json({
      success: false,
      message: "internal server error"
    })
  }
}
