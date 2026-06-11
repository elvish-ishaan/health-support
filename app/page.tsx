import { VolunteerForm } from '@/app/components/VolunteerForm'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-teal-700 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-4">Health Support</h1>
        <p className="text-xl text-teal-100 max-w-2xl mx-auto leading-relaxed">
          Connecting compassionate volunteers with communities that need healthcare support the most.
        </p>
        <a
          href="#volunteer"
          className="mt-8 inline-block rounded-full bg-white text-teal-700 px-8 py-3 text-sm font-semibold hover:bg-teal-50 transition-colors"
        >
          Become a Volunteer
        </a>
      </section>

      <section id="volunteer" className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">
            Volunteer Registration
          </h2>
          <p className="text-gray-500 text-center mb-10">
            Fill in the form below and we will reach out with next steps.
          </p>
          <VolunteerForm />
        </div>
      </section>
    </main>
  )
}
