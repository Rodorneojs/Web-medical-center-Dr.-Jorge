import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase/config'

const schema = z.object({
  patientName: z.string().min(2),
  patientEmail: z.string().email(),
  patientPhone: z.string().min(6),
  reason: z.string().min(10)
})

type FormData = z.infer<typeof schema>

export default function Appointment() {
  const { register, handleSubmit, reset, formState:{errors,isSubmitting} } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    await addDoc(collection(db,'appointments'), {
      ...data,
      status: 'requested',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    alert('Solicitud enviada. Te contactaremos para confirmar.')
    reset()
  }

  return (
    <section className="max-w-md mx-auto p-6">
      <h2 className="font-heading text-2xl mb-4">Reservar cita</h2>
      <form className="space-y-3" onSubmit={handleSubmit(onSubmit)}>
        <input className="w-full border rounded p-2" placeholder="Nombre completo" {...register('patientName')} />
        <Err e={errors.patientName?.message} />
        <input className="w-full border rounded p-2" placeholder="Email" {...register('patientEmail')} />
        <Err e={errors.patientEmail?.message} />
        <input className="w-full border rounded p-2" placeholder="Teléfono / WhatsApp" {...register('patientPhone')} />
        <Err e={errors.patientPhone?.message} />
        <textarea className="w-full border rounded p-2" rows={4} placeholder="Motivo de la consulta" {...register('reason')}/>
        <Err e={errors.reason?.message} />
        <button disabled={isSubmitting} className="bg-primary-500 text-white px-4 py-2 rounded-md">
          {isSubmitting ? 'Enviando…' : 'Enviar solicitud'}
        </button>
      </form>
    </section>
  )
}

function Err({e}:{e?:string}) {
  if (!e) return null
  return <p className="text-xs text-red-600">{e}</p>
}
