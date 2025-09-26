export default function Home() {
  return (
    <section className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      <div>
        <h1 className="font-heading text-3xl mb-2">Salud oncológica con trato humano</h1>
        <p className="text-gray-600 mb-6">
          Cirugía Oncológica • Oncología Médica • Atención en Cochabamba
        </p>
        <div className="flex gap-3">
          <a href="/appointment" className="bg-primary-500 text-white px-4 py-2 rounded-md">Reservar cita</a>
          <a href="https://wa.me/59172229327" className="border px-4 py-2 rounded-md">WhatsApp</a>
        </div>
      </div>
      <div className="rounded-xl border p-6">
        <ul className="space-y-2 text-sm">
          <li>• Consulta oncológica</li>
          <li>• Cirugía de mama y tiroides</li>
          <li>• Segunda opinión</li>
        </ul>
      </div>
    </section>
  )
}
