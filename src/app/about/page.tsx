"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Crown, Target, Heart, Globe, Award, Users, Package, Loader2 } from "lucide-react"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

interface Stat {
  label: string
  value: string
  icon: string
}

interface AboutUsData {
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
  stats: Stat[]
  team_members: TeamMember[]
}

const iconMap: Record<string, React.ElementType> = {
  Users, Package, Globe, Award, Heart, Target,
}

const defaultData: AboutUsData = {
  hero_title: "About LuckyStore",
  hero_description: "Your premier destination for luxury prize draws and exclusive collections.",
  hero_image: "/images/about-hero.jpg",
  story_title: "Our Story",
  story_description: "Founded in 2020, LuckyStore began with a simple idea: make luxury accessible through exciting prize draws.",
  story_image: "/images/about-story.jpg",
  mission_title: "Our Mission",
  mission_description: "To provide an unparalleled luxury experience by offering authentic high-end products through transparent and exciting prize draws.",
  vision_title: "Our Vision",
  vision_description: "To become the world's most trusted luxury prize draw platform, connecting people with their dream products.",
  stats: [
    { label: "Happy Customers", value: "50K+", icon: "Users" },
    { label: "Products", value: "10K+", icon: "Package" },
    { label: "Countries", value: "25+", icon: "Globe" },
    { label: "Awards", value: "15+", icon: "Award" },
  ],
  team_members: [],
}

export default function AboutPage() {
  const [data, setData] = useState<AboutUsData>(defaultData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/about")
        if (!res.ok) throw new Error("Failed to fetch")
        const result = await res.json()
        setData({ ...defaultData, ...result })
      } catch (err) {
        console.error("Error fetching about us:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-luxury-gold-400" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="relative py-24 bg-gradient-to-b from-luxury-blue-900/50 to-background overflow-hidden">
        {data.hero_image && (
          <div className="absolute inset-0 opacity-10">
            <img src={data.hero_image} alt="" className="w-full h-full object-cover" />
          </div>
        )}
        <div className="luxury-container relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 flex items-center justify-center shadow-lg shadow-luxury-gold-500/20">
              <Crown className="w-10 h-10 text-white" />
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold font-display mb-6"
            >
              {data.hero_title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="luxury-gradient-text">{data.hero_title.split(" ").pop()}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              {data.hero_description}
            </motion.p>
          </div>
        </div>
      </div>

      <div className="luxury-container py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
        >
          {data.stats?.map((stat, index) => {
            const Icon = iconMap[stat.icon] || Users
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-luxury-gold-400" />
                </div>
                <p className="text-4xl font-bold luxury-gradient-text mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            )
          })}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="luxury-card p-8"
          >
            {data.story_image && (
              <div className="w-full h-48 rounded-xl overflow-hidden mb-6 border border-luxury-blue-800/30">
                <img src={data.story_image} alt="Our Story" className="w-full h-full object-cover" />
              </div>
            )}
            <h2 className="text-2xl font-bold font-display mb-4">{data.story_title}</h2>
            <p className="text-muted-foreground leading-relaxed">{data.story_description}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="luxury-card p-8">
              <div className="w-12 h-12 rounded-xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-luxury-gold-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">{data.mission_title}</h3>
              <p className="text-muted-foreground leading-relaxed">{data.mission_description}</p>
            </div>
            <div className="luxury-card p-8">
              <div className="w-12 h-12 rounded-xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-luxury-gold-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">{data.vision_title}</h3>
              <p className="text-muted-foreground leading-relaxed">{data.vision_description}</p>
            </div>
          </motion.div>
        </div>

        {data.team_members && data.team_members.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold font-display mb-4">
              Our <span className="luxury-gradient-text">Leadership</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
              Meet the visionaries behind LuckyStore
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {data.team_members.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="luxury-card p-8 group"
                >
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 flex items-center justify-center text-white text-2xl font-bold overflow-hidden group-hover:scale-105 transition-transform">
                    {member.image ? (
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      member.name.split(' ').map(n => n[0]).join('')
                    )}
                  </div>
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-sm text-luxury-gold-400 mb-3">{member.role}</p>
                  {member.bio && (
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  )
}
