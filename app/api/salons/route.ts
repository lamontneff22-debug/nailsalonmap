import { NextRequest, NextResponse } from 'next/server'

// GET /api/salons
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const city = searchParams.get('city')
  const service = searchParams.get('service')
  const limit = searchParams.get('limit') || '20'

  // TODO: Connect to Supabase and fetch salons
  // For now, return dummy data

  return NextResponse.json({
    data: [
      {
        id: '1',
        name: 'Lotus Nails & Spa',
        city: 'Cincinnati',
        rating: 4.8,
        reviews: 124,
      },
    ],
    total: 1,
  })
}

// POST /api/salons
export async function POST(request: NextRequest) {
  // TODO: Create new salon listing
  // Requires authentication

  try {
    const body = await request.json()
    
    return NextResponse.json(
      { message: 'Salon created', id: '1' },
      { status: 201 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400 }
    )
  }
}
