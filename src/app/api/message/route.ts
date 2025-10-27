import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    
    // Extract form fields
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const email = formData.get('email') as string
    const company = formData.get('company') as string
    const inquiry = formData.get('inquiry') as string
    const subjectArea = formData.get('subjectArea') as string
    const experience = formData.get('experience') as string
    const message = formData.get('message') as string
    const cvFile = formData.get('cv') as File | null

    // Validate required fields
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    let cvUrl: string | null = null

    // Handle CV file upload if provided
    if (cvFile && cvFile.size > 0) {
      // Validate file size (10MB limit)
      const maxSize = 10 * 1024 * 1024 // 10MB in bytes
      if (cvFile.size > maxSize) {
        return NextResponse.json(
          { error: 'CV file size exceeds 10MB limit' },
          { status: 400 }
        )
      }

      // Validate file type
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (!allowedTypes.includes(cvFile.type)) {
        return NextResponse.json(
          { error: 'Invalid file type. Only PDF, DOC, and DOCX files are allowed.' },
          { status: 400 }
        )
      }

      try {
        // Generate unique filename
        const timestamp = Date.now()
        const fileExtension = cvFile.name.split('.').pop()
        const fileName = `cv_${firstName}_${lastName}_${timestamp}.${fileExtension}`

        // Upload file to Supabase storage using admin client
        const { data: uploadData, error: uploadError } = await supabaseAdmin.storage
          .from('cv-upload')
          .upload(fileName, cvFile, {
            cacheControl: '3600',
            upsert: false
          })

        if (uploadError) {
          console.error('Supabase upload error:', uploadError)
          return NextResponse.json(
            { error: 'Failed to upload CV file' },
            { status: 500 }
          )
        }

        // Generate a signed URL for the uploaded file (valid for 1 hour)
        const { data: signedUrlData, error: signedUrlError } = await supabaseAdmin.storage
          .from('cv-upload')
          .createSignedUrl(fileName, 3600) // 1 hour expiry

        if (signedUrlError) {
          console.error('Signed URL generation error:', signedUrlError)
          return NextResponse.json(
            { error: 'Failed to generate CV access URL' },
            { status: 500 }
          )
        }

        cvUrl = signedUrlData.signedUrl
      } catch (error) {
        console.error('CV upload error:', error)
        return NextResponse.json(
          { error: 'Failed to process CV file' },
          { status: 500 }
        )
      }
    }

    // Prepare message data for database
    const messageData = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      company: company || null,
      inquiry_type: inquiry || null,
      subject_area: subjectArea || null,
      years_experience: experience || null,
      message: message,
      cv_url: cvUrl,
      created_at: new Date().toISOString(),
      status: 'new'
    }

    // Insert message into Supabase messages table using admin client
    const { data, error } = await supabaseAdmin
      .from('messages')
      .insert([messageData])
      .select()

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json(
        { error: 'Failed to save message' },
        { status: 500 }
      )
    }

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Message sent successfully',
        data: {
          id: data[0]?.id,
          cvUploaded: !!cvUrl
        }
      },
      { status: 200 }
    )

  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
