import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { paymentOperations, membershipOperations, membershipPlanOperations } from '@/lib/db/operations';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-10-29.clover',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'No signature found' },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Error verificando webhook:', err);
      return NextResponse.json(
        { error: 'Webhook signature verification failed' },
        { status: 400 }
      );
    }

    // Manejar el evento
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const metadata = session.metadata;

      if (!metadata) {
        return NextResponse.json({ received: true });
      }

      const { userId, planId, planName } = metadata;

      // Crear registro de pago
      await paymentOperations.create({
        userId,
        amount: (session.amount_total || 0) / 100,
        currency: session.currency?.toUpperCase() || 'USD',
        status: 'completed',
        stripeSessionId: session.id,
        stripePaymentId: session.payment_intent as string,
        planName,
      });

      // Obtener información del plan
      const plan = membershipPlanOperations.findById(planId);

      if (plan) {
        // Crear o actualizar membresía
        const startDate = new Date();
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + plan.duration);

        await membershipOperations.create({
          userId,
          planId,
          startDate,
          endDate,
          status: 'active',
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Error en webhook:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
