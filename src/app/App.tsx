import { useEffect, useState } from "react";
import {
  Calendar, Phone, MapPin, Stethoscope, ShieldCheck, Stars, Menu, X, ChevronRight
} from "lucide-react";

type NavId = "home" | "doctor" | "services" | "testimonials" | "contact";

const NAV: { id: NavId; label: string }[] = [
  { id: "home", label: "Inicio" },
  { id: "doctor", label: "El Doctor" },
  { id: "services", label: "Servicios" },
  { id: "testimonials", label: "Reseñas" },
  { id: "contact", label: "Contacto" },
];

const SERVICES = [
  {
    title: "Consulta oncológica",
    desc: "Evaluación integral y plan de manejo personalizado.",
    icon: <Stethoscope className="w-6 h-6" />,
  },
  {
    title: "Cirugía de mama y tiroides",
    desc: "Procedimientos con técnica segura y enfoque estético.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    title: "Segunda opinión",
    desc: "Revisión clara de diagnósticos y opciones terapéuticas.",
    icon: <Stars className="w-6 h-6" />,
  },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavId>("home");

  // observar secciones para resaltar el nav
  useEffect(() => {
    const ids = NAV.map(n => n.id);
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id as NavId);
        });
      },
      { rootMargin: "-55% 0px -40% 0px", threshold: 0.01 }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: NavId) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen text-slate-800 bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="container h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <span className="text-blue-600">Dr. Jorge Pereyra</span>
          </div>

          {/* desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium hover:text-blue-700 transition ${
                  active === item.id ? "text-blue-700" : "text-slate-600"
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="https://wa.me/59172229327"
              target="_blank"
              className="btn btn-primary h-10"
            >
              <Phone className="w-4 h-4" /> WhatsApp
            </a>
          </nav>

          {/* mobile trigger */}
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* mobile menu */}
        {open && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="container py-3 flex flex-col gap-2">
              {NAV.map(n => (
                <button
                  key={n.id}
                  onClick={() => scrollTo(n.id)}
                  className={`text-left py-2 ${
                    active === n.id ? "text-blue-700 font-semibold" : "text-slate-700"
                  }`}
                >
                  {n.label}
                </button>
              ))}
              <a
                href="https://wa.me/59172229327"
                target="_blank"
                className="btn btn-primary justify-center"
              >
                <Phone className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="anchor-offset section-pad bg-gradient-to-b from-white to-slate-50">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="badge">Cirugía Oncológica</span>
              <span className="badge">Oncología Médica</span>
              <span className="badge">Cochabamba</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Salud oncológica <span className="text-blue-600">con trato humano</span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-xl">
              Atención integral, clara y basada en evidencia. Más de 20 años de experiencia
              acompañando a pacientes y familias.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" onClick={(e)=>{e.preventDefault();scrollTo("contact")}} className="btn btn-primary">
                <Calendar className="w-4 h-4" /> Reservar cita
              </a>
              <a
                className="btn btn-ghost"
                href="https://wa.me/59172229327"
                target="_blank"
              >
                <Phone className="w-4 h-4" /> WhatsApp
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="kpi">
                <h4>22</h4><p>Años</p>
              </div>
              <div className="kpi">
                <h4>146</h4><p>Publicaciones</p>
              </div>
              <div className="kpi">
                <h4>1200+</h4><p>Pacientes/año</p>
              </div>
            </div>
          </div>

          <div className="card">
            <ul className="space-y-3">
              {SERVICES.map(s => (
                <li key={s.title} className="flex gap-3">
                  <div className="text-blue-600">{s.icon}</div>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="text-sm text-slate-600">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              className="mt-6 inline-flex items-center gap-2 text-blue-700 font-medium"
              href="#services"
              onClick={(e)=>{e.preventDefault();scrollTo("services")}}
            >
              Ver todos los servicios <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* DOCTOR */}
      <section id="doctor" className="anchor-offset section-pad">
        <div className="container grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Dr. Jorge Alberto Pereira Torrico</h2>
            <p className="text-slate-600">
              Cirujano Oncólogo. Enfoque humano y comunicación clara en cada etapa del tratamiento.
              Filosofía: tratar la enfermedad sin olvidar a la persona.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="card">
                <h3 className="font-semibold">Formación</h3>
                <ul className="mt-2 text-slate-600 text-sm list-disc pl-5 space-y-1">
                  <li>Especialidad en Cirugía Oncológica</li>
                  <li>Entrenamiento en patología de mama y tiroides</li>
                </ul>
              </div>
              <div className="card">
                <h3 className="font-semibold">Mi enfoque</h3>
                <p className="mt-2 text-slate-600 text-sm">
                  Decisiones compartidas, tratamientos basados en evidencia y seguimiento cercano.
                </p>
              </div>
            </div>
          </div>

          <aside className="card">
            <h4 className="font-semibold mb-2">Consultorio</h4>
            <p className="text-sm text-slate-600">
              Calle Colombia N° 810 esq. 16 de Julio<br />Edif. GUADALUPE, Cochabamba
            </p>
            <a
              className="mt-3 inline-flex items-center gap-2 text-blue-700 font-medium"
              href="https://maps.google.com/?q=Dr+Jorge+Pereyra+Cochabamba"
              target="_blank"
            >
              <MapPin className="w-4 h-4" /> Ver en Google Maps
            </a>
          </aside>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="anchor-offset section-pad bg-white">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold">Servicios</h2>
          <p className="text-slate-600 mt-2 mb-8">
            Atención ambulatoria y procedimientos quirúrgicos seleccionados.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map(s => (
              <div key={s.title} className="card">
                <div className="text-blue-600">{s.icon}</div>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{s.desc}</p>
                <a
                  href="#contact"
                  onClick={(e)=>{e.preventDefault();scrollTo("contact")}}
                  className="mt-4 inline-flex items-center gap-2 text-blue-700 font-medium"
                >
                  Reservar <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="anchor-offset section-pad">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold">Lo que dicen los pacientes</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              { q: "Me explicó todo con calma y empatía.", a: "M.G." },
              { q: "Seguimiento impecable antes y después de cirugía.", a: "A.P." },
              { q: "Excelente trato humano. Lo recomiendo.", a: "R.L." },
            ].map((t, i) => (
              <figure key={i} className="card">
                <blockquote className="text-slate-700">“{t.q}”</blockquote>
                <figcaption className="mt-3 text-sm text-slate-500">— {t.a}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="anchor-offset section-pad bg-white">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Agenda tu cita</h2>
            <p className="text-slate-600 mt-2">
              Escríbenos por WhatsApp o deja tus datos y te llamamos.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/59172229327"
                target="_blank"
                className="btn btn-primary"
              >
                <Phone className="w-4 h-4" /> WhatsApp directo
              </a>
              <a
                href="https://maps.google.com/?q=Dr+Jorge+Pereyra+Cochabamba"
                target="_blank"
                className="btn btn-ghost"
              >
                <MapPin className="w-4 h-4" /> Cómo llegar
              </a>
            </div>
          </div>

          <form
            className="card"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Demo: aquí conectarás con Firestore o WhatsApp API 🤝");
            }}
          >
            <label className="block mb-3">
              <span className="text-sm font-medium">Nombre completo</span>
              <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" required />
            </label>
            <label className="block mb-3">
              <span className="text-sm font-medium">Teléfono / WhatsApp</span>
              <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" required />
            </label>
            <label className="block mb-4">
              <span className="text-sm font-medium">Motivo / Servicio</span>
              <textarea className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" rows={3} />
            </label>
            <button className="btn btn-primary">
              <Calendar className="w-4 h-4" /> Enviar solicitud
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200">
        <div className="container py-8 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Dr. Jorge Pereyra • Cochabamba, Bolivia</p>
          <div className="flex items-center gap-4">
            <a className="hover:text-blue-700" href="#doctor" onClick={(e)=>{e.preventDefault();scrollTo("doctor")}}>El Doctor</a>
            <a className="hover:text-blue-700" href="#services" onClick={(e)=>{e.preventDefault();scrollTo("services")}}>Servicios</a>
            <a className="hover:text-blue-700" href="#contact" onClick={(e)=>{e.preventDefault();scrollTo("contact")}}>Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
