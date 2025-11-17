'use client';

import { useEffect, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';
import { userOperations, membershipOperations, paymentOperations } from '@/lib/db/operations';
import type { User, Membership, Payment } from '@/lib/db/types';

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
      return;
    }

    if (status === 'authenticated') {
      const userRole = (session?.user as any)?.role;
      if (userRole !== 'admin') {
        router.push('/dashboard');
        return;
      }

      // Cargar datos
      setUsers(userOperations.getAll());
      setMemberships(membershipOperations.getAll());
      setPayments(paymentOperations.getAll());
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

  const totalRevenue = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const activeMemberships = memberships.filter((m) => m.status === 'active').length;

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
              <span className="text-2xl font-bold">MEGAGYM Admin</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="hover:text-red-500 transition">
                Dashboard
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
          <h1 className="text-4xl font-bold mb-2">Panel de Administración</h1>
          <p className="text-gray-400">Gestiona usuarios, membresías y pagos</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="text-gray-400 text-sm mb-1">Total Usuarios</div>
            <div className="text-3xl font-bold">{users.length}</div>
          </Card>
          <Card>
            <div className="text-gray-400 text-sm mb-1">Membresías Activas</div>
            <div className="text-3xl font-bold text-green-500">{activeMemberships}</div>
          </Card>
          <Card>
            <div className="text-gray-400 text-sm mb-1">Total Pagos</div>
            <div className="text-3xl font-bold">{payments.length}</div>
          </Card>
          <Card>
            <div className="text-gray-400 text-sm mb-1">Ingresos Totales</div>
            <div className="text-3xl font-bold text-green-500">${totalRevenue.toFixed(2)}</div>
          </Card>
        </div>

        {/* Users Table */}
        <Card className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Usuarios Registrados</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4">Nombre</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Teléfono</th>
                  <th className="text-left py-3 px-4">Rol</th>
                  <th className="text-left py-3 px-4">Fecha Registro</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-800">
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">{user.phone || 'N/A'}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.role === 'admin'
                            ? 'bg-red-500/20 text-red-500'
                            : 'bg-blue-500/20 text-blue-500'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {new Date(user.createdAt).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Memberships Table */}
        <Card className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Membresías</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4">Usuario ID</th>
                  <th className="text-left py-3 px-4">Plan ID</th>
                  <th className="text-left py-3 px-4">Estado</th>
                  <th className="text-left py-3 px-4">Inicio</th>
                  <th className="text-left py-3 px-4">Fin</th>
                </tr>
              </thead>
              <tbody>
                {memberships.map((membership) => (
                  <tr key={membership.id} className="border-b border-gray-800">
                    <td className="py-3 px-4 text-sm">{membership.userId.slice(0, 12)}...</td>
                    <td className="py-3 px-4 text-sm">{membership.planId}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          membership.status === 'active'
                            ? 'bg-green-500/20 text-green-500'
                            : membership.status === 'expired'
                            ? 'bg-yellow-500/20 text-yellow-500'
                            : 'bg-red-500/20 text-red-500'
                        }`}
                      >
                        {membership.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {new Date(membership.startDate).toLocaleDateString('es-ES')}
                    </td>
                    <td className="py-3 px-4">
                      {new Date(membership.endDate).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Payments */}
        <Card>
          <h2 className="text-2xl font-bold mb-4">Pagos Recientes</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4">Fecha</th>
                  <th className="text-left py-3 px-4">Usuario ID</th>
                  <th className="text-left py-3 px-4">Plan</th>
                  <th className="text-left py-3 px-4">Monto</th>
                  <th className="text-left py-3 px-4">Estado</th>
                </tr>
              </thead>
              <tbody>
                {payments
                  .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                  .slice(0, 10)
                  .map((payment) => (
                    <tr key={payment.id} className="border-b border-gray-800">
                      <td className="py-3 px-4">
                        {new Date(payment.createdAt).toLocaleDateString('es-ES')}
                      </td>
                      <td className="py-3 px-4 text-sm">{payment.userId.slice(0, 12)}...</td>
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
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
