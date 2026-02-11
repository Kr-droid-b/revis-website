import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
})

export async function POST(request: NextRequest) {
  try {
    const { service, price, type, locale, customerData, expressShipping } = await request.json()

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: service,
              description: `Motor repair/rewinding service - ${customerData.motorType || 'Service'}`,
            },
            unit_amount: price * 100, // Stripe uses cents
            ...(type === 'subscription' && {
              recurring: {
                interval: 'month',
              },
            }),
          },
          quantity: 1,
        },
      ],
      mode: type === 'subscription' ? 'subscription' : 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/${locale}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/${locale}/checkout?service=${service}&price=${price}`,
      customer_email: customerData.email,
      metadata: {
        service,
        locale,
        customerName: customerData.name,
        customerPhone: customerData.phone,
        customerCompany: customerData.company || '',
        customerCountry: customerData.country,
        motorType: customerData.motorType || '',
        motorBrand: customerData.motorBrand || '',
        motorPower: customerData.motorPower || '',
        motorDiameter: customerData.motorDiameter || '',
        problemDescription: customerData.problemDescription || '',
        expressShipping: expressShipping ? 'yes' : 'no',
      },
    })

    return NextResponse.json({ sessionId: session.id })
  } catch (error: any) {
    console.error('Stripe error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
