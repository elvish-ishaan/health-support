export type VolunteerSkill =
  | 'First Aid'
  | 'Counseling'
  | 'Medicine Delivery'
  | 'Translation'
  | 'Admin'
  | 'Fundraising'

export type VolunteerAvailability = 'weekdays' | 'weekends' | 'both'

export type VolunteerFormStatus = 'idle' | 'submitting' | 'success' | 'error'

export type ChatMessage = {
  role: 'user' | 'assistant'
  content: string
}
