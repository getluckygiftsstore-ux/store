"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Briefcase,
  Plus,
  Search,
  Edit3,
  Trash2,
  ChevronLeft,
  X,
  Loader2,
} from "lucide-react"

interface Job {
  id: string
  title: string
  department: string
  location: string
  type: string
  salary: string
  description: string
  requirements: string
  status: string
  postedAt: string
}

const departments = ["Engineering", "Design", "Marketing", "Operations", "Customer Support", "Sales", "HR"]
const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"]

export default function AdminJobsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingJob, setEditingJob] = useState<Job | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    department: "Engineering",
    location: "",
    type: "Full-time",
    salary: "",
    description: "",
    requirements: [""],
    status: "active",
  })

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role !== "ADMIN") {
      router.push("/dashboard")
    }
  }, [session, status, router])

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "ADMIN") {
      fetchJobs()
    }
  }, [session, status])

  const fetchJobs = async () => {
    try {
      const res = await fetch("/api/jobs?status=all")
      const data = await res.json()
      setJobs(data)
    } catch (error) {
      console.error("Failed to fetch jobs:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const payload = {
      ...formData,
      requirements: formData.requirements.filter((r) => r.trim() !== ""),
    }

    try {
      const url = editingJob ? `/api/jobs/${editingJob.id}` : "/api/jobs"
      const method = editingJob ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setShowModal(false)
        setEditingJob(null)
        resetForm()
        fetchJobs()
      } else {
        const error = await res.json()
        alert(error.error || "Something went wrong")
      }
    } catch (error) {
      console.error("Failed to save job:", error)
      alert("Failed to save job")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" })
      if (res.ok) {
        setDeleteConfirm(null)
        fetchJobs()
      }
    } catch (error) {
      console.error("Failed to delete job:", error)
    }
  }

  const handleEdit = (job: Job) => {
    setEditingJob(job)
    setFormData({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      salary: job.salary,
      description: job.description,
      requirements: JSON.parse(job.requirements),
      status: job.status,
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      title: "",
      department: "Engineering",
      location: "",
      type: "Full-time",
      salary: "",
      description: "",
      requirements: [""],
      status: "active",
    })
  }

  const addRequirement = () => {
    setFormData({ ...formData, requirements: [...formData.requirements, ""] })
  }

  const removeRequirement = (index: number) => {
    const newReqs = formData.requirements.filter((_, i) => i !== index)
    setFormData({ ...formData, requirements: newReqs.length ? newReqs : [""] })
  }

  const updateRequirement = (index: number, value: string) => {
    const newReqs = [...formData.requirements]
    newReqs[index] = value
    setFormData({ ...formData, requirements: newReqs })
  }

  const toggleStatus = async (job: Job) => {
    const newStatus = job.status === "active" ? "closed" : "active"
    try {
      const res = await fetch(`/api/jobs/${job.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })
      if (res.ok) fetchJobs()
    } catch (error) {
      console.error("Failed to toggle status:", error)
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
      case "closed": return "bg-red-500/10 text-red-400 border-red-500/20"
      case "draft": return "bg-amber-500/10 text-amber-400 border-amber-500/20"
      default: return "bg-luxury-blue-900/40 text-muted-foreground border-luxury-blue-800/30"
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-luxury-blue-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-luxury-gold-400 animate-spin" />
      </div>
    )
  }

  if (status === "unauthenticated" || session?.user?.role !== "ADMIN") {
    return null
  }

  return (
    <div className="min-h-screen bg-luxury-blue-950">
      {/* Header */}
      <div className="border-b border-luxury-blue-800/30">
        <div className="luxury-container py-8">
          <Link href="/admin" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-luxury-gold-300 transition-colors mb-4">
            <ChevronLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-luxury-gold-500/10 border border-luxury-gold-500/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-luxury-gold-400" />
                </div>
                <h1 className="text-3xl font-bold luxury-gradient-text">Careers Management</h1>
              </div>
              <p className="text-muted-foreground">Manage job postings</p>
            </div>
            <button
              onClick={() => { setEditingJob(null); resetForm(); setShowModal(true); }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-xl transition-all"
            >
              <Plus className="w-5 h-5" />
              Add New Job
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="luxury-container py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Jobs", value: jobs.length, color: "text-luxury-gold-400" },
            { label: "Active", value: jobs.filter((j) => j.status === "active").length, color: "text-emerald-400" },
            { label: "Closed", value: jobs.filter((j) => j.status === "closed").length, color: "text-red-400" },
            { label: "Drafts", value: jobs.filter((j) => j.status === "draft").length, color: "text-amber-400" },
          ].map((stat) => (
            <div key={stat.label} className="p-6 bg-luxury-blue-900/40 border border-luxury-blue-800/30 rounded-2xl">
              <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-luxury-blue-900/40 border border-luxury-blue-800/30 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-luxury-gold-500/50"
          />
        </div>

        {/* Jobs Table */}
        <div className="bg-luxury-blue-900/40 border border-luxury-blue-800/30 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-luxury-blue-800/30">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-luxury-gold-300">Job Title</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-luxury-gold-300">Department</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-luxury-gold-300">Status</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-luxury-gold-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (
                    <tr key={job.id} className="border-b border-luxury-blue-800/20 hover:bg-luxury-blue-800/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-foreground">{job.title}</div>
                        <div className="text-sm text-muted-foreground">{job.salary}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{job.department}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => toggleStatus(job)}
                          className={`px-3 py-1 text-xs font-medium rounded-full border transition-all ${getStatusColor(job.status)}`}
                        >
                          {job.status}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(job)}
                            className="w-8 h-8 rounded-lg bg-luxury-blue-800/50 hover:bg-luxury-gold-500/20 flex items-center justify-center text-muted-foreground hover:text-luxury-gold-400 transition-all"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(job.id)}
                            className="w-8 h-8 rounded-lg bg-luxury-blue-800/50 hover:bg-red-500/20 flex items-center justify-center text-muted-foreground hover:text-red-400 transition-all"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center">
                      <Briefcase className="w-12 h-12 text-luxury-blue-800 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">No jobs found</h3>
                      <p className="text-muted-foreground">Create your first job posting</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-luxury-blue-900 border border-luxury-blue-800/30 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-luxury-blue-900 border-b border-luxury-blue-800/30 px-6 py-4 flex items-center justify-between z-10">
                <h2 className="text-xl font-bold text-foreground">
                  {editingJob ? "Edit Job" : "Add New Job"}
                </h2>
                <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg hover:bg-luxury-blue-800/50 flex items-center justify-center text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Job Title *</label>
                    <input type="text" required value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                      placeholder="e.g. Senior Frontend Engineer" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Department *</label>
                    <select value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50">
                      {departments.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Location *</label>
                    <input type="text" required value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                      placeholder="e.g. Dubai, UAE" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Job Type *</label>
                    <select value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50">
                      {jobTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Salary Range *</label>
                    <input type="text" required value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                      placeholder="e.g. $80,000 - $120,000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Status</label>
                    <select value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50">
                      <option value="active">Active</option>
                      <option value="closed">Closed</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Description *</label>
                  <textarea required rows={4} value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50 resize-none"
                    placeholder="Describe the role..." />
                </div>

                <div>
                  <label className="block text-sm font-medium text-luxury-gold-300 mb-2">Requirements *</label>
                  <div className="space-y-2">
                    {formData.requirements.map((req, index) => (
                      <div key={index} className="flex gap-2">
                        <input type="text" value={req}
                          onChange={(e) => updateRequirement(index, e.target.value)}
                          className="flex-1 px-4 py-3 bg-luxury-blue-950 border border-luxury-blue-800/30 rounded-xl text-foreground focus:outline-none focus:border-luxury-gold-500/50"
                          placeholder={`Requirement ${index + 1}`} />
                        <button type="button" onClick={() => removeRequirement(index)}
                          className="w-10 h-10 rounded-xl bg-luxury-blue-800/50 hover:bg-red-500/20 flex items-center justify-center text-muted-foreground hover:text-red-400 transition-all">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button type="button" onClick={addRequirement}
                    className="mt-2 inline-flex items-center gap-2 text-sm text-luxury-gold-400 hover:text-luxury-gold-300 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add Requirement
                  </button>
                </div>

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 bg-luxury-blue-800/50 hover:bg-luxury-blue-800 text-foreground font-medium rounded-xl transition-all">
                    Cancel
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 px-6 py-3 bg-luxury-gold-500 hover:bg-luxury-gold-400 text-luxury-blue-950 font-semibold rounded-xl transition-all disabled:opacity-50">
                    {loading ? "Saving..." : editingJob ? "Update Job" : "Create Job"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-luxury-blue-900 border border-red-500/20 rounded-2xl w-full max-w-md p-6"
            >
              <h3 className="text-lg font-bold text-foreground mb-4">Delete Job?</h3>
              <p className="text-muted-foreground mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)}
                  className="flex-1 px-6 py-3 bg-luxury-blue-800/50 hover:bg-luxury-blue-800 text-foreground font-medium rounded-xl transition-all">
                  Cancel
                </button>
                <button onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-400 text-white font-semibold rounded-xl transition-all">
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
