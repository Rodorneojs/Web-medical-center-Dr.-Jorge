export default function Services() {
  const data = [
    { name: 'Consulta oncológica', desc: 'Evaluación diagnóstica y plan terapéutico.' },
    { name: 'Cirugía de mama', desc: 'Tratamiento quirúrgico del cáncer de mama.' },
    { name: 'Cirugía de tiroides', desc: 'Tiroidectomía parcial o total.' }
  ]
  return (
    <section className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-4">
      {data.map(s => (
        <div key={s.name} className="border rounded-lg p-4">
          <h3 className="font-medium">{s.name}</h3>
          <p className="text-sm text-gray-600">{s.desc}</p>
        </div>
      ))}
    </section>
  )
}
