"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Crown,
  Search,
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  ChevronRight,
  Send,
  CheckCircle2,
  Building2,
  Users,
  Globe,
  Heart,
  Zap,
  Coffee,
  GraduationCap,
  PartyPopper,
  Mail,
  Loader2,
  ArrowLeft,
} from "lucide-react"

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  salary: string
  description: string
  requirements: string[]
  postedAt: string
  status: string
}

interface Benefit {
  id: string
  icon: string
  title: string
  description: string
}

const iconMap: Record<string, React.ElementType> = {
  DollarSign,
  Heart,
  GraduationCap,
  Globe,
  Coffee,
  PartyPopper,
  Zap,
  Clock,
  Shield: Heart,
  Star: Heart,
  Gift: Heart,
  Trophy: Heart,
}

const stats = [
  { icon: Users, value: "50+", label: "Team Members" },
  { icon: Globe, value: "12", label: "Countries" },
  { icon: Building2, value: "2", label: "Offices" },
  { icon: Heart, value: "100%", label: "Employee Satisfaction" },
]

function JobCard({ job, index }: { job: Job; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-luxury-blue-900/40 border border-luxury-blue-800/30 rounded-2xl overflow-hidden hover:border-luxury-gold-500/30 transition-all duration-300"
    >
      <div className="p-6 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-luxury-gold-300 transition-colors">
                {job.title}
              </h3>
              <span className="px-3 py-1 text-xs font-medium bg-luxury-gold-500/10 text-luxury-gold-400 rounded-full border border-luxury-gold-500/20">
                {job.department}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-luxury-gold-400" />
                {job.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-luxury-gold-400" />
                {job.type}
              </span>
              <span className="flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-luxury-gold-400" />
                {job.salary}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-luxury-gold-400" />
                {new Date(job.postedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
          <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronRight className="w-5 h-5 text-luxury-gold-400" />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="px-6 pb-6 border-t border-luxury-blue-800/30 pt-6">
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">{job.description}</p>
          <h4 className="text-sm font-semibold text-luxury-gold-300 mb-3">Requirements</h4>
          <ul className="space-y-2 mb-6">
            {job.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-luxury-gold-400 mt-0.5 flex-shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/careers/apply?id=${job.id}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-luxury-gold-500/20"
          >
            <Send className="w-4 h-4" />
            Apply Now
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function CareersPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [benefits, setBenefits] = useState<Benefit[]>([])
  const [departments, setDepartments] = useState<string[]>(["All"])
  const [selectedDepartment, setSelectedDepartment] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchJobs()
    fetchBenefits()
  }, [])

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs")
      const data = await res.json()
      setJobs(data)
      const uniqueDepts = ["All", ...new Set(data.map((j: Job) => j.department))]
      setDepartments(uniqueDepts)
    } catch (error) {
      console.error("Failed to fetch jobs:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchBenefits = async () => {
    try {
      const res = await fetch("/api/benefits")
      const data = await res.json()
      setBenefits(data)
    } catch (error) {
      console.error("Failed to fetch benefits:", error)
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesDepartment = selectedDepartment === "All" || job.department === selectedDepartment
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesDepartment && matchesSearch
  })

  return (
    <div className="min-h-screen bg-luxury-blue-950">
      {/* Back Button */}
      <div className="luxury-container pt-6 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-luxury-gold-300 transition-colors group"
        >
          <div className="w-8 h-8 rounded-lg bg-luxury-blue-900/50 border border-luxury-blue-800/30 flex items-center justify-center group-hover:border-luxury-gold-500/30 group-hover:bg-luxury-gold-500/10 transition-all">
            <ArrowLeft className="w-4 h-4" />
          </div>
          Back to Home
        </Link>
      </div>

      {/* Hero */}
      <section className="relative pt-20 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-gold-500/5 to-transparent" />
        <div className="luxury-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-luxury-gold-500/10 border border-luxury-gold-500/20 rounded-full mb-6">
              <Crown className="w-4 h-4 text-luxury-gold-400" />
              <span className="text-sm font-medium text-luxury-gold-300">Join Our Team</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="luxury-gradient-text">Build the Future</span>
              <br />
              <span className="text-foreground">of Luxury E-Commerce</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We&apos;re building the world&apos;s most premium online shopping experience.
              Join our talented team and help us redefine luxury retail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-luxury-blue-800/30">
        <div className="luxury-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-luxury-gold-400" />
                </div>
                <div className="text-3xl font-bold luxury-gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits - Now Fetched from API */}
      <section className="py-20">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="luxury-gradient-text">Why Work With Us?</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We believe in taking care of our team. Here&apos;s what you can expect when you join LuckyStore.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = iconMap[benefit.icon] || Heart
              return (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-luxury-blue-900/40 border border-luxury-blue-800/30 rounded-2xl hover:border-luxury-gold-500/30 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center mb-4 group-hover:bg-luxury-gold-500/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-luxury-gold-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 border-t border-luxury-blue-800/30">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="luxury-gradient-text">Open Positions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find your perfect role and start your journey with LuckyStore.
            </p>
          </motion.div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search positions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-luxury-blue-900/40 border border-luxury-blue-800/30 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-luxury-gold-500/50 transition-colors"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    selectedDepartment === dept
                      ? "bg-luxury-gold-500 text-luxury-blue-950"
                      : "bg-luxury-blue-900/40 border border-luxury-blue-800/30 text-muted-foreground hover:text-foreground hover:border-luxury-gold-500/30"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Job Listings */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 text-luxury-gold-400 animate-spin" />
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job, index) => <JobCard key={job.id} job={job} index={index} />)
              ) : (
                <div className="text-center py-16">
                  <Search className="w-12 h-12 text-luxury-blue-800 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No positions found</h3>
                  <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-luxury-blue-800/30">
        <div className="luxury-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-luxury-gold-500/10 to-luxury-gold-600/5 border border-luxury-gold-500/20 p-12 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-luxury-gold-500/10 via-transparent to-transparent" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="luxury-gradient-text">Don&apos;t See Your Role?</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We&apos;re always looking for exceptional talent. Send us your resume and tell us why you&apos;d be a great fit for LuckyStore.
              </p>
              <Link
                href="mailto:careers@luckystore.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-luxury-gold-500/20"
              >
                <Mail className="w-5 h-5" />
                Send Open Application
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
