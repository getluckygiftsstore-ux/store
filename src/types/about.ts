export interface AboutUsContent {
  id: string
  hero_title: string
  hero_description: string
  hero_image: string
  story_title: string
  story_description: string
  story_image: string
  mission_title: string
  mission_description: string
  vision_title: string
  vision_description: string
  stats: {
    label: string
    value: string
    icon: string
  }[]
  team_members: TeamMember[]
  created_at?: string
  updated_at?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  social?: {
    twitter?: string
    linkedin?: string
    instagram?: string
  }
}
