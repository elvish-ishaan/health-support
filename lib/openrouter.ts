import OpenAI from 'openai'

export const openrouter = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY!,
})

export const CHAT_MODEL = 'openai/gpt-oss-120b:free'

export const SYSTEM_MESSAGE: OpenAI.ChatCompletionMessageParam = {
  role: 'system',
  content: `You are a helpful assistant for Health Support, a nonprofit NGO dedicated to providing healthcare support to underserved communities. Answer questions about volunteering, healthcare programs, eligibility for services, and how to get involved. Keep answers concise, warm, and professional. If you don't know a specific detail, advise the user to contact Health Support directly via the website form.`,
}
