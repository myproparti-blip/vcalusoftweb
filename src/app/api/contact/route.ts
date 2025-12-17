import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, company, phone, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create WhatsApp message content
    const whatsappMessage = `📧 *New Contact Form Submission*

👤 Name: ${name}
📧 Email: ${email}
🏢 Company: ${company || 'N/A'}
📱 Phone: ${phone || 'N/A'}
📌 Subject: ${subject}

💬 Message:
${message}`

    // Send to free WhatsApp Web API
    const phoneNumber = '919327361477'
    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappWebUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`

    // Log for webhook/automation (optional)
    console.log('WhatsApp message link:', whatsappWebUrl)

    // Alternative: Send via free WhatsApp Web service
    try {
      await fetch(`${process.env.WHATSAPP_API_URL || 'http://localhost:3001'}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: phoneNumber,
          message: whatsappMessage,
        }),
      }).catch(() => {
        // If local service not available, continue anyway
        console.log('Local WhatsApp service not available, using webhook method')
      })
    } catch (error) {
      console.log('WhatsApp service error:', error)
    }

    return NextResponse.json(
      { message: 'Form submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing submission:', error)
    return NextResponse.json(
      { error: 'Failed to process submission' },
      { status: 500 }
    )
  }
}
