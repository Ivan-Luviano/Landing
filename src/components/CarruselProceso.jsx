import { motion } from "framer-motion";
import { Zap, Shield, Code, CheckCircle } from "lucide-react";

const pasos = [
  {
    icono: <Zap size={40} />,
    titulo: "Análisis",
    texto: "Evaluamos tus necesidades para ofrecerte la mejor solución digital.",
  },
  {
    icono: <Shield size={40} />,
    titulo: "Diseño",
    texto: "Creamos interfaces modernas, funcionales y con identidad única.",
  },
  {
    icono: <Code size={40} />,
    titulo: "Desarrollo",
    texto: "Construimos sistemas rápidos, seguros y escalables.",
  },
  {
    icono: <CheckCircle size={40} />,
    titulo: "Entrega",
    texto: "Te entregamos un producto optimizado y listo para crecer contigo.",
  },
];

export default function CarruselProceso() {
  return (
    <section id="proceso" className="py-24 px-10 bg-[#0A1A2F] text-white">
      <h2 className="text-4xl font-bold text-center mb-12 text-[#00C6D7]">
        Nuestro Proceso
      </h2>
      <div className="flex flex-col md:flex-row justify-center gap-8 max-w-6xl mx-auto">
        {pasos.map((paso, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 border border-white/10 rounded-2xl p-6 text-center shadow-xl backdrop-blur-md w-full md:w-1/4"
          >
            <div className="text-[#00AEEF] mb-4 flex justify-center">
              {paso.icono}
            </div>
            <h3 className="text-xl font-semibold mb-2 text-white">
              {paso.titulo}
            </h3>
            <p className="text-gray-300">{paso.texto}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
