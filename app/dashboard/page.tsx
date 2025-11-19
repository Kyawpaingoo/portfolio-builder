"use client"

import { useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import Link from "next/link"

interface Portfolio {
  id: string
  title: string
  slug: string
  description: string | null
  isPublic: boolean
  _count: {
    projects: number
  }
}

export default function DashboardPage() {
  const { data: session } = useSession()
  const [portfolios, setPortfolios] = useState<Portfolio[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPortfolios()
  }, [])

  const fetchPortfolios = async () => {
    try {
      const response = await fetch("/api/portfolios")
      if (response.ok) {
        const data = await response.json()
        setPortfolios(data)
      }
    } catch (error) {
      console.error("Error fetching portfolios:", error)
    } finally {
      setLoading(false)
    }
  }

  const createPortfolio = async () => {
    const title = prompt("Enter portfolio title:")
    if (!title) return

    try {
      const response = await fetch("/api/portfolios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      })

      if (response.ok) {
        fetchPortfolios()
      }
    } catch (error) {
      console.error("Error creating portfolio:", error)
    }
  }

  if (loading) {
    return <div>Loading portfolios...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Portfolios</h1>
        <button
          onClick={createPortfolio}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
        >
          + Create Portfolio
        </button>
      </div>

      {portfolios.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-900 mb-2">No portfolios yet</h3>
          <p className="text-gray-600 mb-4">Create your first portfolio to get started</p>
          <button
            onClick={createPortfolio}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
          >
            Create Portfolio
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolios.map((portfolio) => (
            <Link
              key={portfolio.id}
              href={`/dashboard/portfolio/${portfolio.id}`}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold mb-2">{portfolio.title}</h3>
              {portfolio.description && (
                <p className="text-gray-600 mb-4">{portfolio.description}</p>
              )}
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{portfolio._count.projects} projects</span>
                <span className={portfolio.isPublic ? "text-green-600" : "text-gray-400"}>
                  {portfolio.isPublic ? "Public" : "Private"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
