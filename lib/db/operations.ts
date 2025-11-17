import { users, membershipPlans, memberships, payments, classes, generateId, initializeData } from './data';
import { User, MembershipPlan, Membership, Payment, Class } from './types';
import bcrypt from 'bcryptjs';

// Inicializar datos al importar
initializeData();

// User Operations
export const userOperations = {
  findByEmail: (email: string): User | undefined => {
    return users.find(user => user.email === email);
  },

  findById: (id: string): User | undefined => {
    return users.find(user => user.id === id);
  },

  create: async (data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> => {
    const user: User = {
      ...data,
      id: generateId('user'),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    users.push(user);
    return user;
  },

  update: async (id: string, data: Partial<User>): Promise<User | null> => {
    const index = users.findIndex(user => user.id === id);
    if (index === -1) return null;

    users[index] = {
      ...users[index],
      ...data,
      updatedAt: new Date(),
    };
    return users[index];
  },

  getAll: (): User[] => {
    return users;
  },
};

// Membership Plan Operations
export const membershipPlanOperations = {
  findById: (id: string): MembershipPlan | undefined => {
    return membershipPlans.find(plan => plan.id === id);
  },

  getAll: (): MembershipPlan[] => {
    return membershipPlans;
  },

  getActive: (): MembershipPlan[] => {
    return membershipPlans.filter(plan => plan.active);
  },

  create: async (data: Omit<MembershipPlan, 'id' | 'createdAt' | 'updatedAt'>): Promise<MembershipPlan> => {
    const plan: MembershipPlan = {
      ...data,
      id: generateId('plan'),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    membershipPlans.push(plan);
    return plan;
  },

  update: async (id: string, data: Partial<MembershipPlan>): Promise<MembershipPlan | null> => {
    const index = membershipPlans.findIndex(plan => plan.id === id);
    if (index === -1) return null;

    membershipPlans[index] = {
      ...membershipPlans[index],
      ...data,
      updatedAt: new Date(),
    };
    return membershipPlans[index];
  },
};

// Membership Operations
export const membershipOperations = {
  findById: (id: string): Membership | undefined => {
    return memberships.find(membership => membership.id === id);
  },

  findByUserId: (userId: string): Membership[] => {
    return memberships.filter(membership => membership.userId === userId);
  },

  getActiveMembership: (userId: string): Membership | undefined => {
    return memberships.find(
      membership => membership.userId === userId && membership.status === 'active'
    );
  },

  create: async (data: Omit<Membership, 'id' | 'createdAt' | 'updatedAt'>): Promise<Membership> => {
    const membership: Membership = {
      ...data,
      id: generateId('membership'),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    memberships.push(membership);
    return membership;
  },

  update: async (id: string, data: Partial<Membership>): Promise<Membership | null> => {
    const index = memberships.findIndex(membership => membership.id === id);
    if (index === -1) return null;

    memberships[index] = {
      ...memberships[index],
      ...data,
      updatedAt: new Date(),
    };
    return memberships[index];
  },

  getAll: (): Membership[] => {
    return memberships;
  },
};

// Payment Operations
export const paymentOperations = {
  findById: (id: string): Payment | undefined => {
    return payments.find(payment => payment.id === id);
  },

  findByUserId: (userId: string): Payment[] => {
    return payments.filter(payment => payment.userId === userId);
  },

  create: async (data: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Payment> => {
    const payment: Payment = {
      ...data,
      id: generateId('payment'),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    payments.push(payment);
    return payment;
  },

  update: async (id: string, data: Partial<Payment>): Promise<Payment | null> => {
    const index = payments.findIndex(payment => payment.id === id);
    if (index === -1) return null;

    payments[index] = {
      ...payments[index],
      ...data,
      updatedAt: new Date(),
    };
    return payments[index];
  },

  getAll: (): Payment[] => {
    return payments;
  },
};

// Class Operations
export const classOperations = {
  findById: (id: string): Class | undefined => {
    return classes.find(cls => cls.id === id);
  },

  getAll: (): Class[] => {
    return classes;
  },

  getActive: (): Class[] => {
    return classes.filter(cls => cls.active);
  },

  create: async (data: Omit<Class, 'id' | 'createdAt' | 'updatedAt'>): Promise<Class> => {
    const newClass: Class = {
      ...data,
      id: generateId('class'),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    classes.push(newClass);
    return newClass;
  },

  update: async (id: string, data: Partial<Class>): Promise<Class | null> => {
    const index = classes.findIndex(cls => cls.id === id);
    if (index === -1) return null;

    classes[index] = {
      ...classes[index],
      ...data,
      updatedAt: new Date(),
    };
    return classes[index];
  },
};

// Helper function to verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// Helper function to hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}
