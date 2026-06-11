# health support: Healthcare Volunteer Support App

A mini healthcare support web app built for an NGO concept submission. Volunteers can register through a form and an AI chatbot answers common FAQ questions about the organization.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL prisma orm |
| AI | OpenRouter API using gpt-oss 120b oss model |
| Deployment | Vercel |

## Features

- **Volunteer Registration Form** — Captures name, email, phone, skills, availability, and city. Submissions are saved to a Postgres database via Prisma.
- **AI FAQ Chatbot** — A floating chat widget powered by OpenRouter. It answers common questions about Health support programs, volunteering, and healthcare services using a custom system prompt.

## AI Idea

The chatbot uses OpenRouter to access a free LLM with a healthcare NGO system prompt. When a user asks a question (e.g., "How do I become a volunteer?"), the app sends the conversation history to the OpenRouter API and displays the response. This allows the NGO to handle common inquiries automatically without human intervention.

## NGO Use Case

Health support is a nonprofit that deploys volunteers to deliver medicines, run first-aid camps, and connect underserved families to healthcare services. This app lets them:
- Recruit volunteers digitally and store registrations in a database
- Automatically answer FAQs 24/7 via the AI chatbot widget and will reducing staff workload


