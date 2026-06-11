import { type NextRequest } from 'next/server'
import { prisma } from '@/lib/db'
import type { VolunteerSkill, VolunteerAvailability } from '@/types'

type VolunteerBody = {
  name: string
  email: string
  phone?: string
  skills: VolunteerSkill[]
  availability: VolunteerAvailability
  city: string
  message?: string
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as VolunteerBody
  const { name, email, phone, skills, availability, city, message } = body

  if (!name || name.trim() === '') {
    return Response.json({ error: 'Name is required.' }, { status: 400 })
  }
  if (!email || !email.includes('@')) {
    return Response.json({ error: 'A valid email is required.' }, { status: 400 })
  }
  if (!availability) {
    return Response.json({ error: 'Availability is required.' }, { status: 400 })
  }
  if (!city || city.trim() === '') {
    return Response.json({ error: 'City is required.' }, { status: 400 })
  }

  try {
    await prisma.volunteer.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || null,
        skills: skills ?? [],
        availability,
        city: city.trim(),
        message: message?.trim() || null,
      },
    })

    return Response.json({ success: true })
  } catch (err) {
    console.error('Failed to save volunteer:', err)
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
