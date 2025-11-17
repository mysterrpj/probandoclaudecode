import { User, MembershipPlan, Membership, Payment, Class } from './types';
import bcrypt from 'bcryptjs';

// In-memory database (en producción, esto debería ser una base de datos real)
export const users: User[] = [];
export const membershipPlans: MembershipPlan[] = [];
export const memberships: Membership[] = [];
export const payments: Payment[] = [];
export const classes: Class[] = [];

// Inicializar datos de ejemplo
export function initializeData() {
  // Crear un usuario administrador por defecto si no existe
  if (users.length === 0) {
    const hashedPassword = bcrypt.hashSync('admin123', 10);
    users.push({
      id: 'admin-1',
      name: 'Administrador',
      email: 'admin@megagym.com',
      password: hashedPassword,
      phone: '555-0000',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  // Crear planes de membresía por defecto si no existen
  if (membershipPlans.length === 0) {
    membershipPlans.push(
      {
        id: 'plan-1',
        name: 'Plan Básico',
        description: 'Perfecto para comenzar tu viaje fitness',
        price: 29.99,
        duration: 30,
        features: [
          'Acceso al gimnasio',
          'Vestuarios y duchas',
          'Asesoría inicial',
          'Horario: Lunes a Viernes 6am-10pm'
        ],
        active: true,
        stripePriceId: 'price_basic',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'plan-2',
        name: 'Plan Premium',
        description: 'Para los que buscan más en su entrenamiento',
        price: 49.99,
        duration: 30,
        features: [
          'Todo lo del Plan Básico',
          'Acceso a clases grupales',
          'Plan de entrenamiento personalizado',
          'Acceso 24/7',
          '1 sesión de nutrición al mes'
        ],
        active: true,
        stripePriceId: 'price_premium',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'plan-3',
        name: 'Plan VIP',
        description: 'La experiencia completa de fitness y bienestar',
        price: 79.99,
        duration: 30,
        features: [
          'Todo lo del Plan Premium',
          'Entrenador personal (4 sesiones/mes)',
          'Acceso a zona VIP y spa',
          'Toallas y amenidades premium',
          'Bebidas deportivas incluidas',
          'Nutricionista dedicado',
          'Descuento en productos del gym'
        ],
        active: true,
        stripePriceId: 'price_vip',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    );
  }

  // Crear clases por defecto si no existen
  if (classes.length === 0) {
    classes.push(
      {
        id: 'class-1',
        name: 'Yoga',
        description: 'Mejora tu flexibilidad y encuentra tu equilibrio interior',
        instructor: 'María González',
        schedule: [
          { day: 'Lunes', time: '7:00 AM' },
          { day: 'Miércoles', time: '7:00 AM' },
          { day: 'Viernes', time: '7:00 AM' },
        ],
        capacity: 20,
        duration: 60,
        active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'class-2',
        name: 'Spinning',
        description: 'Cardio intenso sobre bicicleta con música motivadora',
        instructor: 'Carlos Ruiz',
        schedule: [
          { day: 'Martes', time: '6:00 PM' },
          { day: 'Jueves', time: '6:00 PM' },
          { day: 'Sábado', time: '9:00 AM' },
        ],
        capacity: 25,
        duration: 45,
        active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'class-3',
        name: 'CrossFit',
        description: 'Entrenamiento funcional de alta intensidad',
        instructor: 'Roberto Sánchez',
        schedule: [
          { day: 'Lunes', time: '5:00 PM' },
          { day: 'Miércoles', time: '5:00 PM' },
          { day: 'Viernes', time: '5:00 PM' },
        ],
        capacity: 15,
        duration: 60,
        active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'class-4',
        name: 'Zumba',
        description: 'Baila y quema calorías al ritmo de la música latina',
        instructor: 'Ana Martínez',
        schedule: [
          { day: 'Martes', time: '7:00 PM' },
          { day: 'Jueves', time: '7:00 PM' },
        ],
        capacity: 30,
        duration: 60,
        active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'class-5',
        name: 'Pilates',
        description: 'Fortalece tu core y mejora tu postura',
        instructor: 'Laura Pérez',
        schedule: [
          { day: 'Lunes', time: '8:00 AM' },
          { day: 'Miércoles', time: '8:00 AM' },
          { day: 'Viernes', time: '8:00 AM' },
        ],
        capacity: 15,
        duration: 60,
        active: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    );
  }
}

// Función para generar IDs únicos
export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
