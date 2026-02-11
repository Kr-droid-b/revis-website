import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import nodemailer from 'nodemailer'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-11-20.acacia',
})

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    
    // Send email notification to business
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_FROM,
      subject: `New Order - ${session.metadata?.service}`,
      html: `
        <h2>New Order Received</h2>
        <p><strong>Service:</strong> ${session.metadata?.service}</p>
        <p><strong>Amount:</strong> €${(session.amount_total! / 100).toFixed(2)}</p>
        
        <h3>Customer Information</h3>
        <p><strong>Name:</strong> ${session.metadata?.customerName}</p>
        <p><strong>Email:</strong> ${session.customer_email}</p>
        <p><strong>Phone:</strong> ${session.metadata?.customerPhone}</p>
        <p><strong>Company:</strong> ${session.metadata?.customerCompany || 'N/A'}</p>
        <p><strong>Country:</strong> ${session.metadata?.customerCountry}</p>
        
        ${session.metadata?.motorType ? `
          <h3>Motor Information</h3>
          <p><strong>Type:</strong> ${session.metadata?.motorType}</p>
          <p><strong>Brand:</strong> ${session.metadata?.motorBrand}</p>
          <p><strong>Power:</strong> ${session.metadata?.motorPower} kW</p>
          <p><strong>Diameter:</strong> ${session.metadata?.motorDiameter} cm</p>
          <p><strong>Problem:</strong> ${session.metadata?.problemDescription}</p>
          <p><strong>Express Shipping:</strong> ${session.metadata?.expressShipping === 'yes' ? 'Yes' : 'No'}</p>
        ` : ''}
        
        <p><strong>Order ID:</strong> ${session.id}</p>
      `,
    })

    // Send confirmation email to customer
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: session.customer_email!,
      subject: 'Order Confirmation - Revis 2015',
      html: `
        <h2>Thank You for Your Order!</h2>
        <p>Dear ${session.metadata?.customerName},</p>
        <p>We have received your order and payment successfully.</p>
        
        <h3>Order Details</h3>
        <p><strong>Service:</strong> ${session.metadata?.service}</p>
        <p><strong>Amount Paid:</strong> €${(session.amount_total! / 100).toFixed(2)}</p>
        <p><strong>Order ID:</strong> ${session.id}</p>
        
        <h3>Next Steps</h3>
        <ol>
          <li>You will receive detailed shipping instructions within 24 hours</li>
          <li>Ship your motor to our address in Ruse, Bulgaria</li>
          <li>We will diagnose and repair your motor</li>
          <li>We will ship it back to you</li>
        </ol>
        
        <p><strong>Our Address:</strong><br>
        Ревис 2015 ЕООД<br>
        бул. Гоце Делчев 78<br>
        7000 Русе, България</p>
        
        <p>If you have any questions, please contact us at revis@abv.bg or +359 88 867 3925</p>
        
        <p>Best regards,<br>
        Revis 2015 Team</p>
      `,
    })
  }

  return NextResponse.json({ received: true })
}
