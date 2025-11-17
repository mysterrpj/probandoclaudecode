import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg flex items-center justify-center font-bold text-xl">
                M
              </div>
              <span className="text-2xl font-bold">MEGAGYM</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#planes" className="hover:text-red-500 transition">Planes</Link>
              <Link href="#clases" className="hover:text-red-500 transition">Clases</Link>
              <Link href="#contacto" className="hover:text-red-500 transition">Contacto</Link>
              <Link href="/login" className="hover:text-red-500 transition">Iniciar Sesión</Link>
              <Link
                href="/register"
                className="bg-gradient-to-r from-red-600 to-orange-600 px-6 py-2 rounded-full hover:shadow-lg hover:shadow-red-500/50 transition"
              >
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Transforma Tu Cuerpo
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              El mejor gimnasio para alcanzar tus metas de fitness. Equipamiento de última generación, entrenadores expertos y una comunidad motivadora.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-gradient-to-r from-red-600 to-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition transform hover:scale-105"
              >
                Comienza Hoy
              </Link>
              <Link
                href="#planes"
                className="border-2 border-red-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-600/10 transition"
              >
                Ver Planes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">¿Por Qué MEGAGYM?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-xl hover:shadow-lg hover:shadow-red-500/20 transition">
              <div className="w-16 h-16 bg-red-600 rounded-lg flex items-center justify-center mb-4 text-3xl">
                💪
              </div>
              <h3 className="text-2xl font-bold mb-4">Equipamiento Premium</h3>
              <p className="text-gray-400">
                Máquinas de última tecnología y pesas de calidad profesional para maximizar tus resultados.
              </p>
            </div>
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-xl hover:shadow-lg hover:shadow-red-500/20 transition">
              <div className="w-16 h-16 bg-red-600 rounded-lg flex items-center justify-center mb-4 text-3xl">
                👨‍🏫
              </div>
              <h3 className="text-2xl font-bold mb-4">Entrenadores Expertos</h3>
              <p className="text-gray-400">
                Personal certificado y con años de experiencia para guiarte en cada paso de tu transformación.
              </p>
            </div>
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-xl hover:shadow-lg hover:shadow-red-500/20 transition">
              <div className="w-16 h-16 bg-red-600 rounded-lg flex items-center justify-center mb-4 text-3xl">
                🏋️
              </div>
              <h3 className="text-2xl font-bold mb-4">Clases Variadas</h3>
              <p className="text-gray-400">
                Yoga, Spinning, CrossFit, Zumba y más. Encuentra la clase perfecta para ti.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Preview */}
      <section id="planes" className="py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Planes de Membresía</h2>
          <p className="text-center text-gray-400 mb-16">Elige el plan que mejor se adapte a tus necesidades</p>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-2">Plan Básico</h3>
              <div className="text-4xl font-bold mb-4">
                $29.99<span className="text-xl text-gray-400">/mes</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li>✓ Acceso al gimnasio</li>
                <li>✓ Vestuarios y duchas</li>
                <li>✓ Asesoría inicial</li>
              </ul>
              <Link
                href="/planes"
                className="block w-full text-center bg-gray-700 px-6 py-3 rounded-full hover:bg-gray-600 transition"
              >
                Más Detalles
              </Link>
            </div>
            <div className="bg-gradient-to-b from-red-900 to-gray-900 p-8 rounded-xl border-2 border-red-600 transform scale-105">
              <div className="bg-red-600 text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">POPULAR</div>
              <h3 className="text-2xl font-bold mb-2">Plan Premium</h3>
              <div className="text-4xl font-bold mb-4">
                $49.99<span className="text-xl text-gray-400">/mes</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li>✓ Todo del Plan Básico</li>
                <li>✓ Clases grupales ilimitadas</li>
                <li>✓ Acceso 24/7</li>
                <li>✓ Nutrición mensual</li>
              </ul>
              <Link
                href="/planes"
                className="block w-full text-center bg-gradient-to-r from-red-600 to-orange-600 px-6 py-3 rounded-full hover:shadow-lg hover:shadow-red-500/50 transition"
              >
                Más Detalles
              </Link>
            </div>
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-2">Plan VIP</h3>
              <div className="text-4xl font-bold mb-4">
                $79.99<span className="text-xl text-gray-400">/mes</span>
              </div>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li>✓ Todo del Plan Premium</li>
                <li>✓ Entrenador personal</li>
                <li>✓ Zona VIP y spa</li>
                <li>✓ Bebidas incluidas</li>
              </ul>
              <Link
                href="/planes"
                className="block w-full text-center bg-gray-700 px-6 py-3 rounded-full hover:bg-gray-600 transition"
              >
                Más Detalles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Preview */}
      <section id="clases" className="py-20 px-6 bg-gray-900/50">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Nuestras Clases</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Yoga', 'Spinning', 'CrossFit', 'Zumba', 'Pilates', 'Boxing'].map((clase) => (
              <div key={clase} className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl hover:shadow-lg hover:shadow-red-500/20 transition">
                <h3 className="text-xl font-bold mb-2">{clase}</h3>
                <p className="text-gray-400">Clases grupales con instructores certificados</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/clases"
              className="inline-block bg-gradient-to-r from-red-600 to-orange-600 px-8 py-3 rounded-full hover:shadow-lg hover:shadow-red-500/50 transition"
            >
              Ver Horarios Completos
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">¿Listo para Comenzar?</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Únete a nuestra comunidad y comienza tu transformación hoy mismo. Primera clase gratis para nuevos miembros.
          </p>
          <Link
            href="/register"
            className="inline-block bg-gradient-to-r from-red-600 to-orange-600 px-12 py-4 rounded-full text-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition transform hover:scale-105"
          >
            Únete Ahora
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-black py-12 px-6 border-t border-gray-800">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg flex items-center justify-center font-bold text-xl">
                  M
                </div>
                <span className="text-2xl font-bold">MEGAGYM</span>
              </div>
              <p className="text-gray-400">Tu destino para el fitness y el bienestar.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contacto</h4>
              <p className="text-gray-400">Email: info@megagym.com</p>
              <p className="text-gray-400">Tel: (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Horario</h4>
              <p className="text-gray-400">Lun - Vie: 5:00 AM - 11:00 PM</p>
              <p className="text-gray-400">Sáb - Dom: 7:00 AM - 9:00 PM</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MEGAGYM. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
