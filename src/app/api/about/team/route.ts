import { supabase } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    if (!supabase) return NextResponse.json({ error: 'DB not configured' }, { status: 500 })

    const { data: { user } } = await supabase.auth.getUser()
    if (!user || user.email !== 'ahazatb@gmail.com') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const body = await request.json()

    const { data, error } = await supabase
      .from('team_members')
      .insert(body)
      .select()
      .single()

    if (error) {
      console.error('Error adding team member:', error)
      return NextResponse.json({ error: 'Failed to add team member' }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}