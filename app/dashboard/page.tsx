'use client';

import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { membershipOperations, paymentOperations, membershipPlanOperations } from '@/lib/db/operations';
import type { Membership, Payment, MembershipPlan } from '@/lib/db/types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface EnrichedMembership extends Membership {
  plan?: MembershipPlan;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [membership, setMembership] = useState<EnrichedMembership | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
      return;
    }

    if (status === 'authenticated' && session?.user) {
      const userId = (session.user as any).id;

      // Obtener membresía activa
      const activeMembership = membershipOperations.getActiveMembership(userId);
      if (activeMembership) {
        const plan = membershipPlanOperations.findById(activeMembership.planId);
        setMembership({ ...activeMembership, plan });
      }

      // Obtener historial de pagos
      const userPayments = paymentOperations.findByUserId(userId);
      setPayments(userPayments.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()));

      setLoading(false);
    }
  }, [status, session, router]);

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Cargando...</p>
        </div>
      </div>
    );
  }

  const getDaysRemaining = (endDate: Date) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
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
              <Link href="/planes" className="hover:text-red-500 transition">
                Planes
              </Link>
              <Link href="/clases" className="hover:text-red-500 transition">
                Clases
              </Link>
              <Button variant="secondary" onClick={() => signOut({ callbackUrl: '/' })}>
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Bienvenido, {session?.user?.name}</h1>
          <p className="text-gray-400">Gestiona tu membresía y revisa tu actividad</p>
        </div>

        {/* Membership Status */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <h2 className="text-2xl font-bold mb-4">Estado de Membresía</h2>
            {membership ? (
              <div>
                <div className="bg-gradient-to-r from-red-600 to-orange-600 p-4 rounded-lg mb-4">
                  <div className="text-sm font-semibold mb-1">Plan Actual</div>
                  <div className="text-3xl font-bold">{membership.plan?.name}</div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Estado:</span>
                    <span className="font-semibold text-green-500">
                      {membership.status === 'active' ? 'Activa' : 'Inactiva'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Fecha de inicio:</span>
                    <span className="font-semibold">
                      {format(new Date(membership.startDate), 'dd MMM yyyy', { locale: es })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Fecha de vencimiento:</span>
                    <span className="font-semibold">
                      {format(new Date(membership.endDate), 'dd MMM yyyy', { locale: es })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Días restantes:</span>
                    <span className="font-semibold text-red-500">
                      {getDaysRemaining(membership.endDate)} días
                    </span>
                  </div>
                </div>
                <div className="mt-6">
                  <Link href="/planes">
                    <Button variant="outline" className="w-full">
                      Renovar o Cambiar Plan
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-400 mb-4">No tienes una membresía activa</p>
                <Link href="/planes">
                  <Button>Ver Planes</Button>
                </Link>
              </div>
            )}
          </Card>

          <Card>
            <h2 className="text-2xl font-bold mb-4">Acceso Rápido</h2>
            <div className="space-y-3">
              <Link
                href="/clases"
                className="block bg-gray-800 hover:bg-gray-700 p-4 rounded-lg transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">Ver Clases</h3>
                    <p className="text-sm text-gray-400">Horarios y descripción de clases</p>
                  </div>
                  <span className="text-2xl">🏋️</span>
                </div>
              </Link>
              <Link
                href="/planes"
                className="block bg-gray-800 hover:bg-gray-700 p-4 rounded-lg transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">Explorar Planes</h3>
                    <p className="text-sm text-gray-400">Descubre todos nuestros planes</p>
                  </div>
                  <span className="text-2xl">💪</span>
                </div>
              </Link>
              {membership?.plan && (
                <div className="bg-gray-800 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">Beneficios de tu Plan</h3>
                  <ul className="text-sm text-gray-300 space-y-1">
                    {membership.plan.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Payment History */}
        <Card>
          <h2 className="text-2xl font-bold mb-4">Historial de Pagos</h2>
          {payments.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-3 px-4">Fecha</th>
                    <th className="text-left py-3 px-4">Plan</th>
                    <th className="text-left py-3 px-4">Monto</th>
                    <th className="text-left py-3 px-4">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((payment) => (
                    <tr key={payment.id} className="border-b border-gray-800">
                      <td className="py-3 px-4">
                        {format(new Date(payment.createdAt), 'dd MMM yyyy', { locale: es })}
                      </td>
                      <td className="py-3 px-4">{payment.planName}</td>
                      <td className="py-3 px-4 font-semibold">
                        ${payment.amount.toFixed(2)} {payment.currency}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            payment.status === 'completed'
                              ? 'bg-green-500/20 text-green-500'
                              : payment.status === 'pending'
                              ? 'bg-yellow-500/20 text-yellow-500'
                              : 'bg-red-500/20 text-red-500'
                          }`}
                        >
                          {payment.status === 'completed'
                            ? 'Completado'
                            : payment.status === 'pending'
                            ? 'Pendiente'
                            : 'Fallido'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              No tienes pagos registrados aún
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
