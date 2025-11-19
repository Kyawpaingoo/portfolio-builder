"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { FiEdit, FiTrash2, FiEye, FiPlus, FiShare2 } from "react-icons/fi"

interface Project {
  id: string
  title: string
  description: string | null
  githubUrl: string | null
  imageUrl: string | null
  order: number
}

interface Portfolio {
  id: string
  title: string
  slug: string
  description: string | null
  isPublic: boolean
  projects: Project[]
}

export default function PortfolioDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPortfolio()
  }, [params.id])

  const fetchPortfolio = async () => {
    try {
      const response = await fetch(`/api/portfolios/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setPortfolio(data)
      }
    } catch (error) {
      console.error("Error fetching portfolio:", error)
    } finally {
      setLoading(false)
    }
  }

  const createProject = async () => {
    const title = prompt("Enter project title:")
    if (!title) return

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          portfolioId: params.id,
          title,
        }),
      })

      if (response.ok) {
        fetchPortfolio()
      }
    } catch (error) {
      console.error("Error creating project:", error)
    }
  }

  const deleteProject = async (projectId: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return

    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        fetchPortfolio()
      }
    } catch (error) {
      console.error("Error deleting project:", error)
    }
  }

  const togglePublic = async () => {
    if (!portfolio) return

    try {
      const response = await fetch(`/api/portfolios/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: portfolio.title,
          description: portfolio.description,
          isPublic: !portfolio.isPublic,
        }),
      })

      if (response.ok) {
        fetchPortfolio()
      }
    } catch (error) {
      console.error("Error updating portfolio:", error)
    }
  }

  const copyShareLink = () => {
    const url = `${window.location.origin}/portfolio/${portfolio?.slug}`
    navigator.clipboard.writeText(url)
    alert("Share link copied to clipboard!")
  }

  if (loading) {
    return <div>Loading portfolio...</div>
  }

  if (!portfolio) {
    return <div>Portfolio not found</div>
  }

  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{portfolio.title}</h1>
            {portfolio.description && (
              <p className="text-gray-600">{portfolio.description}</p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={togglePublic}
              className={`px-4 py-2 rounded-lg font-medium ${
                portfolio.isPublic
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {portfolio.isPublic ? "Public" : "Private"}
            </button>
            {portfolio.isPublic && (
              <button
                onClick={copyShareLink}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <FiShare2 size={16} />
                Share
              </button>
            )}
            <Link
              href={`/portfolio/${portfolio.slug}`}
              target="_blank"
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
            >
              <FiEye size={16} />
              Preview
            </Link>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Projects</h2>
          <button
            onClick={createProject}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
          >
            <FiPlus size={18} />
            Add Project
          </button>
        </div>

        {portfolio.projects.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow border-2 border-dashed">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
            <p className="text-gray-600 mb-4">Add your first project to get started</p>
            <button
              onClick={createProject}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
            >
              Add Project
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.projects.map((project) => (
              <div
                key={project.id}
                className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
              >
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                {project.description && (
                  <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-sm mb-4 block"
                  >
                    View on GitHub
                  </a>
                )}
                <div className="flex gap-2 mt-4">
                  <Link
                    href={`/dashboard/project/${project.id}`}
                    className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                  >
                    <FiEdit size={14} />
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteProject(project.id)}
                    className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                  >
                    <FiTrash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
