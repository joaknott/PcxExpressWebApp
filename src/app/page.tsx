import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* NAVBAR */}
      <nav className="border-b border-gray-800 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="PCX Logo" width={40} height={40} />
          <span className="text-xl font-bold text-cyan-400">PCX Computación</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/" className="text-gray-300 hover:text-cyan-400 transition">Inicio</Link>
          <Link href="/products" className="text-gray-300 hover:text-cyan-400 transition">Productos</Link>
          <Link href="/login" className="bg-cyan-500 hover:bg-cyan-600 text-black font-medium px-4 py-2 rounded-lg transition">
            Ingresar
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-8 py-20 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">
          Soluciones tecnológicas para tu <span className="text-cyan-400">equipo</span>
        </h1>
        <p className="text-gray-400 text-xl mb-10">
          Reparación, mantenimiento y soporte técnico para PCs, notebooks, monitores, impresoras y consolas.
        </p>
        <a href="#solicitud" className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold px-8 py-4 rounded-xl text-lg transition">
          Solicitá un servicio
        </a>
      </section>

      {/* SERVICIOS */}
      <section className="px-8 py-16 bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-12">Nuestros servicios</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { icon: "🖥️", titulo: "Reparación de PCs y Notebooks", desc: "Diagnóstico y reparación de hardware y software." },
            { icon: "🖨️", titulo: "Impresoras y Monitores", desc: "Service y mantenimiento de periféricos." },
            { icon: "🎮", titulo: "Consolas", desc: "Reparación de PlayStation, Xbox y más." },
            { icon: "🌐", titulo: "Ayuda Remota", desc: "Soporte técnico vía AnyDesk sin salir de tu casa." },
            { icon: "💿", titulo: "Instalación de Windows", desc: "Instalamos y configuramos tu sistema operativo." },
            { icon: "🧹", titulo: "Limpieza y Mantenimiento", desc: "Limpieza interna y optimización de rendimiento." },
          ].map((s) => (
            <div key={s.titulo} className="bg-gray-800 rounded-xl p-6 flex flex-col gap-3 border border-gray-700 hover:border-cyan-500 transition">
              <span className="text-4xl">{s.icon}</span>
              <h3 className="text-lg font-semibold">{s.titulo}</h3>
              <p className="text-gray-400 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORMULARIO */}
      <section id="solicitud" className="px-8 py-20 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Solicitá un servicio</h2>
        <form className="flex flex-col gap-5 bg-gray-900 p-8 rounded-2xl border border-gray-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-gray-400 text-sm">Nombre</label>
              <input name="nombre" type="text" required className="w-full mt-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="text-gray-400 text-sm">Email</label>
              <input name="email" type="email" required className="w-full mt-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-cyan-500" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-gray-400 text-sm">Teléfono (opcional)</label>
              <input name="numero" type="tel" className="w-full mt-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="text-gray-400 text-sm">Tipo de dispositivo</label>
              <select name="tipoDispositivo" required className="w-full mt-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-cyan-500">
                <option value="">Seleccioná...</option>
                <option>PC de escritorio</option>
                <option>Notebook</option>
                <option>Monitor</option>
                <option>Impresora</option>
                <option>Consola</option>
                <option>Otro</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-gray-400 text-sm">Descripción del problema</label>
            <textarea name="descripcion" required rows={4} className="w-full mt-1 px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-cyan-500 resize-none" />
          </div>
          <button type="submit" className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-xl transition text-lg">
            Enviar solicitud
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 px-8 py-6 text-center text-gray-500 text-sm">
        © 2025 PCX Computación — Todos los derechos reservados
      </footer>

    </div>
  )
}