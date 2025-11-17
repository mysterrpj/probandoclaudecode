import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { membershipOperations, membershipPlanOperations } from '@/lib/db/operations';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const memberships = membershipOperations.findByUserId(userId);

    // Enriquecer con información del plan
    const enrichedMemberships = memberships.map(membership => {
      const plan = membershipPlanOperations.findById(membership.planId);
      return {
        ...membership,
        plan,
      };
    });

    return NextResponse.json(enrichedMemberships);
  } catch (error) {
    console.error('Error al obtener membresías:', error);
    return NextResponse.json(
      { error: 'Error al obtener membresías' },
      { status: 500 }
    );
  }
}
