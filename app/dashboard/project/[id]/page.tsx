"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import BlockEditor from "@/components/BlockEditor"
import { FiSave, FiArrowLeft } from "react-icons/fi"

interface Block {
  id: string
  type: string
  content: any
  order: number
}

interface Project {
  id: string
  title: string
  description: string | null
  githubUrl: string | null
  imageUrl: string | null
  blocks: Block[]
  portfolio: {
    id: string
    title: string
  }
}

export default function ProjectEditorPage() {
  const params = useParams()
  const router = useRouter()
  const [project, setProject] = useState<Project | null>(null)
  const [blocks, setBlocks] = useState<Block[]>([])
  const [saving, setSaving] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [githubUrl, setGithubUrl] = useState("")
  const [imageUrl, setImageUrl] = useState("")

  useEffect(() => {
    fetchProject()
  }, [params.id])

  const fetchProject = async () => {
    try {
      const response = await fetch(`/api/projects/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setProject(data)
        setBlocks(data.blocks || [])
        setTitle(data.title || "")
        setDescription(data.description || "")
        setGithubUrl(data.githubUrl || "")
        setImageUrl(data.imageUrl || "")
      }
    } catch (error) {
      console.error("Error fetching project:", error)
    }
  }

  const handleAddBlock = async (type: string) => {
    try {
      const response = await fetch("/api/blocks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: params.id,
          type,
          content: { text: "", url: "", code: "", language: "" },
        }),
      })

      if (response.ok) {
        const newBlock = await response.json()
        setBlocks([...blocks, newBlock])
      }
    } catch (error) {
      console.error("Error adding block:", error)
    }
  }

  const handleDeleteBlock = async (blockId: string) => {
    try {
      const response = await fetch(`/api/blocks/${blockId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setBlocks(blocks.filter((b) => b.id !== blockId))
      }
    } catch (error) {
      console.error("Error deleting block:", error)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Update project details
      await fetch(`/api/projects/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          githubUrl,
          imageUrl,
        }),
      })

      // Update blocks
      await fetch("/api/blocks", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blocks }),
      })

      alert("Project saved successfully!")
    } catch (error) {
      console.error("Error saving project:", error)
      alert("Error saving project")
    } finally {
      setSaving(false)
    }
  }

  if (!project) {
    return <div>Loading project...</div>
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() => router.push(`/dashboard/portfolio/${project.portfolio.id}`)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <FiArrowLeft size={20} />
          Back to {project.portfolio.title}
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50"
        >
          <FiSave size={18} />
          {saving ? "Saving..." : "Save Project"}
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">Project Details</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Project Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="My Awesome Project"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="Brief description of your project..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub Repository URL
            </label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://github.com/username/repo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Featured Image URL
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com/image.jpg"
            />
            {imageUrl && (
              <img src={imageUrl} alt="Preview" className="mt-2 max-w-xs rounded" />
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4">Content Blocks</h2>
        <BlockEditor
          blocks={blocks}
          onBlocksChange={setBlocks}
          onAddBlock={handleAddBlock}
          onDeleteBlock={handleDeleteBlock}
        />
      </div>
    </div>
  )
}
