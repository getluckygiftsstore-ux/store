"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  LayoutDashboard, Save, Plus, Trash2, Users, BarChart3, Type, FileText,
  Loader2, AlertTriangle, Crown, ArrowLeft, Info
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface TeamMember {
  id?: string
  name: string
  role: string
  bio: string
  image: string
  display_order: number
}

interface AboutUsData {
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
  stats: { label: string; value: string; icon: string }[]
  team_members: TeamMember[]
}

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Overview" },
  { href: "/admin/products", icon: LayoutDashboard, label: "Products" },
  { href: "/admin/orders", icon: LayoutDashboard, label: "Orders" },
  { href: "/admin/about", icon: Info, label: "About Us" },
]

const statIcons = ["Users", "Package", "Globe", "Award", "Heart", "Star", "TrendingUp", "DollarSign"]

export default function AdminAboutPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"hero" | "story" | "stats" | "team">("hero")

  const [data, setData] = useState<AboutUsData>({
    id: "",
    hero_title: "",
    hero_description: "",
    hero_image: "",
    story_title: "",
    story_description: "",
    story_image: "",
    mission_title: "",
    mission_description: "",
    vision_title: "",
    vision_description: "",
    stats: [
      { label: "", value: "", icon: "Users" },
      { label: "", value: "", icon: "Package" },
      { label: "", value: "", icon: "Globe" },
      { label: "", value: "", icon: "Award" },
    ],
    team_members: [],
  })

  const [newMember, setNewMember] = useState<TeamMember>({
    name: "", role: "", bio: "", image: "", display_order: 0,
  })

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/about")
        if (!res.ok) throw new Error("Failed to fetch")
        const result = await res.json()
        setData(result)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    if (status === "authenticated") fetchData()
  }, [status])

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-luxury-gold-400" />
      </div>
    )
  }

  if (!session || (session.user as any)?.role !== "ADMIN") {
    router.push("/")
    return null
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const { team_members, ...aboutData } = data
      const res = await fetch("/api/about", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aboutData),
      })
      if (!res.ok) throw new Error("Failed to save")
      alert("Saved successfully!")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleAddMember = async () => {
    if (!newMember.name || !newMember.role) return
    try {
      const res = await fetch("/api/about/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newMember,
          about_us_id: data.id,
          display_order: data.team_members.length,
        }),
      })
      if (!res.ok) throw new Error("Failed to add")
      const member = await res.json()
      setData(prev => ({ ...prev, team_members: [...prev.team_members, member] }))
      setNewMember({ name: "", role: "", bio: "", image: "", display_order: 0 })
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleDeleteMember = async (id: string) => {
    if (!confirm("Delete this team member?")) return
    try {
      const res = await fetch(`/api/about/team/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete")
      setData(prev => ({
        ...prev,
        team_members: prev.team_members.filter(m => m.id !== id),
      }))
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleUpdateMember = async (id: string, updates: Partial<TeamMember>) => {
    try {
      const res = await fetch(`/api/about/team/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      })
      if (!res.ok) throw new Error("Failed to update")
      const updated = await res.json()
      setData(prev => ({
        ...prev,
        team_members: prev.team_members.map(m => m.id === id ? updated : m),
      }))
    } catch (err: any) {
      setError(err.message)
    }
  }

  const tabs = [
    { id: "hero" as const, label: "Hero Section", icon: Type },
    { id: "story" as const, label: "Story & Mission", icon: FileText },
    { id: "stats" as const, label: "Statistics", icon: BarChart3 },
    { id: "team" as const, label: "Team Members", icon: Users },
  ]

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-luxury-blue-950/95 backdrop-blur-xl border-b border-luxury-blue-800/30">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 rounded-lg flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg luxury-gradient-text">Admin Panel</span>
          </div>
          <Link href="/admin" className="text-sm text-muted-foreground hover:text-luxury-gold-400 transition-colors flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 min-h-[calc(100vh-64px)] bg-luxury-blue-950 border-r border-luxury-blue-800/30 hidden lg:block">
          <nav className="p-4 space-y-1">
            {sidebarLinks.map((link) => (
              <Link key={link.href} href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                  link.href === "/admin/about"
                    ? "bg-luxury-gold-500/10 text-luxury-gold-400 border border-luxury-gold-500/20"
                    : "text-muted-foreground hover:bg-luxury-blue-900/50 hover:text-foreground"
                )}>
                <link.icon className="w-5 h-5" />
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold font-display">
                  About Us <span className="luxury-gradient-text">Content</span>
                </h1>
                <p className="text-sm text-muted-foreground mt-1">Manage your About Us page content</p>
              </div>
              <button onClick={handleSave} disabled={saving}
                className="flex items-center gap-2 px-6 py-2.5 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-lg transition-colors disabled:opacity-50">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-3 text-red-400">
                <AlertTriangle className="w-5 h-5" /> {error}
              </div>
            )}

            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {tabs.map((tab) => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                    activeTab === tab.id
                      ? "bg-luxury-gold-500/10 text-luxury-gold-400 border border-luxury-gold-500/20"
                      : "text-muted-foreground hover:bg-luxury-blue-900/30 hover:text-foreground border border-transparent"
                  )}>
                  <tab.icon className="w-4 h-4" /> {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "hero" && (
              <div className="luxury-card p-6 space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Type className="w-5 h-5 text-luxury-gold-400" /> Hero Section
                </h3>
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <input type="text" value={data.hero_title}
                    onChange={(e) => setData(prev => ({ ...prev, hero_title: e.target.value }))}
                    className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20"
                    placeholder="About LuckyStore" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea value={data.hero_description}
                    onChange={(e) => setData(prev => ({ ...prev, hero_description: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20 resize-none"
                    placeholder="Your premier destination..." />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Hero Image URL</label>
                  <input type="text" value={data.hero_image}
                    onChange={(e) => setData(prev => ({ ...prev, hero_image: e.target.value }))}
                    className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20"
                    placeholder="/images/about-hero.jpg" />
                  {data.hero_image && (
                    <div className="mt-3 relative w-full h-48 rounded-lg overflow-hidden border border-luxury-blue-800/30">
                      <img src={data.hero_image} alt="Hero" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "story" && (
              <div className="space-y-6">
                <div className="luxury-card p-6 space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-luxury-gold-400" /> Our Story
                  </h3>
                  <div>
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <input type="text" value={data.story_title}
                      onChange={(e) => setData(prev => ({ ...prev, story_title: e.target.value }))}
                      className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Description</label>
                    <textarea value={data.story_description}
                      onChange={(e) => setData(prev => ({ ...prev, story_description: e.target.value }))}
                      rows={4}
                      className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20 resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Story Image URL</label>
                    <input type="text" value={data.story_image}
                      onChange={(e) => setData(prev => ({ ...prev, story_image: e.target.value }))}
                      className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20" />
                    {data.story_image && (
                      <div className="mt-3 relative w-full h-48 rounded-lg overflow-hidden border border-luxury-blue-800/30">
                        <img src={data.story_image} alt="Story" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="luxury-card p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Type className="w-5 h-5 text-luxury-gold-400" /> Mission & Vision
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Mission Title</label>
                        <input type="text" value={data.mission_title}
                          onChange={(e) => setData(prev => ({ ...prev, mission_title: e.target.value }))}
                          className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Mission Description</label>
                        <textarea value={data.mission_description}
                          onChange={(e) => setData(prev => ({ ...prev, mission_description: e.target.value }))}
                          rows={3}
                          className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20 resize-none" />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Vision Title</label>
                        <input type="text" value={data.vision_title}
                          onChange={(e) => setData(prev => ({ ...prev, vision_title: e.target.value }))}
                          className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Vision Description</label>
                        <textarea value={data.vision_description}
                          onChange={(e) => setData(prev => ({ ...prev, vision_description: e.target.value }))}
                          rows={3}
                          className="w-full px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20 resize-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "stats" && (
              <div className="luxury-card p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-luxury-gold-400" /> Statistics
                </h3>
                <div className="space-y-4">
                  {data.stats.map((stat, index) => (
                    <div key={index} className="flex gap-4 items-start p-4 bg-luxury-blue-900/30 rounded-lg border border-luxury-blue-800/30">
                      <div className="flex-1 grid grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-muted-foreground mb-1">Label</label>
                          <input type="text" value={stat.label}
                            onChange={(e) => {
                              const newStats = [...data.stats]
                              newStats[index] = { ...stat, label: e.target.value }
                              setData(prev => ({ ...prev, stats: newStats }))
                            }}
                            className="w-full px-3 py-2 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-sm text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                            placeholder="Happy Customers" />
                        </div>
                        <div>
                          <label className="block text-xs text-muted-foreground mb-1">Value</label>
                          <input type="text" value={stat.value}
                            onChange={(e) => {
                              const newStats = [...data.stats]
                              newStats[index] = { ...stat, value: e.target.value }
                              setData(prev => ({ ...prev, stats: newStats }))
                            }}
                            className="w-full px-3 py-2 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-sm text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                            placeholder="50K+" />
                        </div>
                        <div>
                          <label className="block text-xs text-muted-foreground mb-1">Icon</label>
                          <select value={stat.icon}
                            onChange={(e) => {
                              const newStats = [...data.stats]
                              newStats[index] = { ...stat, icon: e.target.value }
                              setData(prev => ({ ...prev, stats: newStats }))
                            }}
                            className="w-full px-3 py-2 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-sm text-foreground focus:outline-none focus:border-luxury-gold-500/50">
                            {statIcons.map(icon => <option key={icon} value={icon}>{icon}</option>)}
                          </select>
                        </div>
                      </div>
                      <button onClick={() => {
                        const newStats = data.stats.filter((_, i) => i !== index)
                        setData(prev => ({ ...prev, stats: newStats }))
                      }}
                        className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  <button onClick={() => setData(prev => ({
                    ...prev,
                    stats: [...prev.stats, { label: "", value: "", icon: "Users" }]
                  }))}
                    className="flex items-center gap-2 px-4 py-2 border border-luxury-gold-500/30 text-luxury-gold-400 hover:bg-luxury-gold-500/10 rounded-lg transition-colors text-sm">
                    <Plus className="w-4 h-4" /> Add Statistic
                  </button>
                </div>
              </div>
            )}

            {activeTab === "team" && (
              <div className="space-y-6">
                <div className="luxury-card p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-luxury-gold-400" /> Add Team Member
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" value={newMember.name}
                      onChange={(e) => setNewMember(prev => ({ ...prev, name: e.target.value }))}
                      className="px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20"
                      placeholder="Full Name" />
                    <input type="text" value={newMember.role}
                      onChange={(e) => setNewMember(prev => ({ ...prev, role: e.target.value }))}
                      className="px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20"
                      placeholder="Job Title" />
                    <input type="text" value={newMember.image}
                      onChange={(e) => setNewMember(prev => ({ ...prev, image: e.target.value }))}
                      className="px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20"
                      placeholder="Image URL" />
                    <textarea value={newMember.bio}
                      onChange={(e) => setNewMember(prev => ({ ...prev, bio: e.target.value }))}
                      className="px-4 py-3 bg-luxury-blue-900/50 border border-luxury-blue-800/50 rounded-lg text-foreground focus:outline-none focus:border-luxury-gold-500/50 focus:ring-2 focus:ring-luxury-gold-500/20 resize-none"
                      placeholder="Short Bio" rows={1} />
                  </div>
                  <button onClick={handleAddMember}
                    className="mt-4 flex items-center gap-2 px-6 py-2.5 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-lg transition-colors">
                    <Plus className="w-4 h-4" /> Add Member
                  </button>
                </div>

                <div className="luxury-card p-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-luxury-gold-400" /> Current Team Members ({data.team_members.length})
                  </h3>
                  {data.team_members.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No team members yet</p>
                  ) : (
                    <div className="space-y-3">
                      {data.team_members.map((member) => (
                        <div key={member.id} className="flex items-center gap-4 p-4 bg-luxury-blue-900/30 rounded-lg border border-luxury-blue-800/30">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-luxury-gold-400 to-luxury-gold-600 flex items-center justify-center text-white font-bold text-sm shrink-0 overflow-hidden">
                            {member.image ? (
                              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                            ) : (
                              member.name.split(' ').map(n => n[0]).join('')
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <input type="text" value={member.name}
                              onChange={(e) => handleUpdateMember(member.id!, { name: e.target.value })}
                              className="w-full bg-transparent border-none text-foreground font-semibold focus:outline-none focus:ring-0 p-0" />
                            <input type="text" value={member.role}
                              onChange={(e) => handleUpdateMember(member.id!, { role: e.target.value })}
                              className="w-full bg-transparent border-none text-luxury-gold-400 text-sm focus:outline-none focus:ring-0 p-0" />
                          </div>
                          <button onClick={() => handleDeleteMember(member.id!)}
                            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
