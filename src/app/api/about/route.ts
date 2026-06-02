import { supabase } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    if (!supabase) return NextResponse.json({ error: 'DB not configured' }, { status: 500 })

    const { data: aboutData, error: aboutError } = await supabase
      .from('about_us')
      .select('*')
      .single()

    if (aboutError) {
      console.error('Error fetching about us:', aboutError)
      return NextResponse.json({ error: 'Failed to fetch about us content' }, { status: 500 })
    }

    const { data: teamData, error: teamError } = await supabase
      .from('team_members')
      .select('*')
      .eq('about_us_id', aboutData.id)
      .order('display_order', { ascending: true })

    if (teamError) console.error('Error fetching team members:', teamError)

    return NextResponse.json({ ...aboutData, team_members: teamData || [] })
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    if (!supabase) return NextResponse.json({ error: 'DB not configured' }, { status: 500 })

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.user_metadata?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const body = await request.json()
    const { id, team_members, ...aboutData } = body

    const { data, error } = await supabase
      .from('about_us')
      .update(aboutData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating about us:', error)
      return NextResponse.json({ error: 'Failed to update about us content' }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}