import { useState } from "react";
import { CheckCircle, Star, Shield, Zap } from "lucide-react";
import logo from "./assets/logo.png";
import CarruselProceso from "./components/CarruselProceso";






export default function App() {
  return (
    <div className="min-h-screen text-gray-900 bg-gradient-to-b from-white via-slate-50 to-slate-100">

      {/* NAVBAR */}
      <header className="flex justify-between items-center px-10 py-6 backdrop-blur-md bg-white/60 shadow-sm sticky top-0 z-50 border-b border-slate-200">
        <div className="flex items-center gap-3">
  <img src={logo} alt="Logo" className="h-12 w-12 object-contain animate-zoomIn" />
  <span className="text-2xl font-bold text-yellow-300">Nexus Storm Services</span>
</div>

        <nav className="space-x-8 text-gray-700 font-medium hidden md:block">
          <a href="#" className="hover:text-yellow-400 transition">Inicio</a>
          <a href="#servicios" className="hover:text-yellow-400 transition">Servicios</a>
          <a href="#proceso" className="hover:text-yellow-400 transition">Proceso</a>
          <a href="#portafolio" className="hover:text-yellow-400 transition">Portafolio</a>
         
          <a href="#sesion" className="hover:text-yellow-400 transition">Iniciar sesión</a>
          <a href="#comenzar" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow">Comenzar</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="text-center py-32 px-6 bg-gradient-to-r from-black to-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30" />
        <h2 className="text-6xl font-extrabold leading-tight mb-6 drop-shadow-xl animate-fade-in">
          Transformamos ideas en <span className="text-yellow-300">software excepcional</span>
        </h2>
        <p className="text-lg text-yellow-200 max-w-3xl mx-auto mb-10">
          Soluciones tecnológicas innovadoras que elevan tu negocio. Arquitecturas escalables, interfaces modernas y resultados reales.
        </p>

        <div className="flex justify-center gap-6">
          <button className="px-8 py-3 text-lg font-semibold bg-yellow-300 text-black rounded-xl hover:bg-yellow-400 transition shadow-lg">
            Solicitar Demo
          </button>
          <button className="px-8 py-3 text-lg font-semibold bg-white/10 backdrop-blur border border-white/40 rounded-xl hover:bg-white/20 transition shadow-lg">
            Ver Proyectos
          </button>
        </div>
      </section>


  {/* STATS SECTION */}
<section className="bg-black text-white py-20">
  <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

    <div className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg animate-zoomIn">
      <CheckCircle className="mx-auto mb-3" size={40} />
      <h3 className="text-3xl font-bold">150+</h3>
      <p className="text-sm text-white/70">Proyectos Completados</p>
    </div>

    <div className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg animate-zoomIn delay-75">
      <Star className="mx-auto mb-3" size={40} />
      <h3 className="text-3xl font-bold">98%</h3>
      <p className="text-sm text-white/70">Satisfacción Cliente</p>
    </div>

    <div className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg animate-zoomIn delay-150">
      <Shield className="mx-auto mb-3" size={40} />
      <h3 className="text-3xl font-bold">50+</h3>
      <p className="text-sm text-white/70">Clientes Activos</p>
    </div>

    <div className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur-lg animate-zoomIn delay-200">
      <Zap className="mx-auto mb-3" size={40} />
      <h3 className="text-3xl font-bold">24/7</h3>
      <p className="text-sm text-white/70">Soporte Técnico</p>
    </div>

  </div>
</section>



      {/* SERVICIOS */}
      <section id="servicios" className="py-24 px-10">
        <h3 className="text-4xl font-bold text-yellow-300 text-center mb-14 text-slate-800">Servicios que impulsan tu negocio</h3>
        <p className="text-lg text-black-200 max-w-3xl mx-auto mb-10">Soluciones tecnologicas completas adaptadas a tus necesidades especificas.</p>
        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
         {[{
  title: "Desarrollo Web",
  desc: "Aplicaciones web modernas y escalables con las últimas tecnologías. React, Next.js, Node.js y mas"
},{
  title: "Aplicaciones Móviles",
  desc: "Lleva tu negocio a la mano de tus clientes. Aplicaciones móviles profesionales que fortalecen tu marca, mejoran la experiencia de usuario y hacen crecer tu empresa en el mundo digital."
},{
  title: "Cloud & DevOps",
  desc: "Infraestructura cloud robusta con CI/CD automatizado para entregas continuas.",
  list: [
    "AWS & Azure",
    "Docker & Kubernetes",
    "Monitoreo 24/7"
  ]
}].map((s, i) => (
  <div key={i} className="p-10 bg-white rounded-2xl shadow-lg hover:shadow-xl transition border border-slate-200">
    <h4 className="text-2xl font-semibold mb-3 text-blue-700">{s.title}</h4>
    <p className="text-gray-600 leading-relaxed mb-4">{s.desc}</p>

    {s.list && (
      <ul className="space-y-2 text-gray-700">
        {s.list.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            {item}
          </li>
        ))}
      </ul>
    )}
  </div>
  
))}

        </div>
      </section>
      
   {/* PROCESO */}
<section id="proceso" className="py-24 px-10 bg-gray-900 text-white">
  <h3 className="text-4xl font-bold text-yellow-300 text-center mb-6">
    Nuestro Proceso
  </h3>
  <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12 text-center">
    Metodología ágil y transparente para garantizar el éxito de tu proyecto.
  </p>

  <CarruselProceso />
</section>



      {/* FOOTER */}
      <footer id="contacto" className="py-10 text-center text-sm text-gray-600 border-t border-slate-200 bg-white/60 backdrop-blur">
        © {new Date().getFullYear()} Nexus Storm Services — Todos los derechos reservados.
      </footer>

    </div>
  );
}
