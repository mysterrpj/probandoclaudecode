'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { membershipPlanOperations } from '@/lib/db/operations';
import type { MembershipPlan } from '@/lib/db/types';

export default function PlanesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    // Cargar planes activos
    const activePlans = membershipPlanOperations.getActive();
    setPlans(activePlans);
  }, []);

  const handleSelectPlan = async (planId: string) => {
    if (status === 'unauthenticated') {
      router.push('/login?redirect=/planes');
      return;
    }

    setLoading(planId);

    try {
      const response = await fetch('/api/payments/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ planId }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Error al crear sesión de pago');
        setLoading(null);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al procesar el pago');
      setLoading(null);
    }
  };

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
                  <Link href="/clases" className="hover:text-red-500 transition">
                    Clases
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
            Planes de Membresía
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a tus necesidades y objetivos fitness
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-12 px-6 pb-20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={plan.id}
                className={`${
                  index === 1
                    ? 'bg-gradient-to-b from-red-900 to-gray-900 border-2 border-red-600 transform md:scale-105'
                    : 'bg-gradient-to-b from-gray-800 to-gray-900 border border-gray-700'
                } rounded-xl p-8 relative`}
              >
                {index === 1 && (
                  <div className="bg-red-600 text-sm font-bold px-3 py-1 rounded-full inline-block mb-4 absolute -top-3 left-1/2 transform -translate-x-1/2">
                    POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2 mt-4">{plan.name}</h3>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                <div className="text-4xl font-bold mb-6">
                  ${plan.price.toFixed(2)}
                  <span className="text-xl text-gray-400">/mes</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-red-500 mr-2">✓</span>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={index === 1 ? 'primary' : 'secondary'}
                  className="w-full"
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={loading === plan.id}
                >
                  {loading === plan.id ? 'Procesando...' : 'Seleccionar Plan'}
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-16 max-w-4xl mx-auto">
            <Card>
              <h3 className="text-2xl font-bold mb-4">Preguntas Frecuentes</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="font-bold text-white mb-2">¿Puedo cancelar mi membresía en cualquier momento?</h4>
                  <p>Sí, puedes cancelar tu membresía en cualquier momento desde tu panel de control.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">¿Los pagos son seguros?</h4>
                  <p>Absolutamente. Utilizamos Stripe, uno de los procesadores de pagos más seguros del mundo.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">¿Puedo cambiar de plan después?</h4>
                  <p>Sí, puedes actualizar o degradar tu plan desde tu cuenta en cualquier momento.</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
