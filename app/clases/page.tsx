'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { classOperations } from '@/lib/db/operations';
import type { Class } from '@/lib/db/types';

export default function ClasesPage() {
  const { data: session } = useSession();
  const [classes, setClasses] = useState<Class[]>([]);

  useEffect(() => {
    const activeClasses = classOperations.getActive();
    setClasses(activeClasses);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Navbar */}
      <nav className="border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg flex items-center justify-center font-bold text-xl">
                M
              </div>
              <span className="text-2xl font-bold">MEGAGYM</span>
            </Link>
            <div className="flex items-center space-x-4">
              {session ? (
                <>
                  <Link href="/dashboard" className="hover:text-red-500 transition">
                    Dashboard
                  </Link>
                  <Link href="/planes" className="hover:text-red-500 transition">
                    Planes
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/login" className="hover:text-red-500 transition">
                    Iniciar Sesión
                  </Link>
                  <Link href="/register">
                    <Button>Registrarse</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="py-16 px-6">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Nuestras Clases
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Clases grupales dirigidas por instructores certificados
          </p>
        </div>
      </section>

      {/* Classes */}
      <section className="py-12 px-6 pb-20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-6">
            {classes.map((clase) => (
              <Card key={clase.id} className="hover:shadow-lg hover:shadow-red-500/20 transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{clase.name}</h3>
                    <p className="text-gray-400">{clase.description}</p>
                  </div>
                  <div className="bg-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {clase.duration} min
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-gray-300">
                    <span className="font-semibold mr-2">Instructor:</span>
                    {clase.instructor}
                  </div>
                  <div className="flex items-center text-gray-300">
                    <span className="font-semibold mr-2">Capacidad:</span>
                    {clase.capacity} personas
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-4">
                  <h4 className="font-semibold mb-3">Horarios:</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {clase.schedule.map((schedule, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-800 px-4 py-2 rounded-lg flex justify-between items-center"
                      >
                        <span className="font-medium">{schedule.day}</span>
                        <span className="text-red-500 font-semibold">{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {!session && (
            <div className="mt-16 text-center">
              <Card className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold mb-4">¿Listo para unirte?</h3>
                <p className="text-gray-400 mb-6">
                  Regístrate hoy y obtén acceso a todas nuestras clases grupales
                </p>
                <Link href="/register">
                  <Button>Crear Cuenta</Button>
                </Link>
              </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
