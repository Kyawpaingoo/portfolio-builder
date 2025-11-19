import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { FiGithub, FiExternalLink } from "react-icons/fi"

interface Block {
  id: string
  type: string
  content: string
  order: number
}

function BlockRenderer({ block }: { block: Block }) {
  const content = JSON.parse(block.content)

  switch (block.type) {
    case "heading":
      return <h2 className="text-3xl font-bold mb-4">{content.text}</h2>

    case "text":
      return <p className="text-gray-700 mb-4 whitespace-pre-wrap">{content.text}</p>

    case "image":
      return content.url ? (
        <img src={content.url} alt="" className="w-full rounded-lg mb-4" />
      ) : null

    case "code":
      return (
        <div className="mb-4">
          {content.language && (
            <div className="bg-gray-700 text-white text-sm px-4 py-2 rounded-t-lg">
              {content.language}
            </div>
          )}
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-b-lg overflow-x-auto">
            <code>{content.code}</code>
          </pre>
        </div>
      )

    case "github":
      return content.url ? (
        <a
          href={content.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
        >
          <FiGithub size={20} />
          View on GitHub
          <FiExternalLink size={16} />
        </a>
      ) : null

    default:
      return null
  }
}

export default async function PublicPortfolioPage({
  params,
}: {
  params: { slug: string }
}) {
  const portfolio = await prisma.portfolio.findUnique({
    where: { slug: params.slug },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      projects: {
        orderBy: { order: "asc" },
        include: {
          blocks: {
            orderBy: { order: "asc" },
          },
        },
      },
    },
  })

  if (!portfolio || !portfolio.isPublic) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{portfolio.title}</h1>
          {portfolio.description && (
            <p className="text-xl text-gray-600">{portfolio.description}</p>
          )}
          <p className="text-sm text-gray-500 mt-2">
            By {portfolio.user.name || portfolio.user.email}
          </p>
        </div>
      </header>

      {/* Projects */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        {portfolio.projects.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-600">No projects in this portfolio yet.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {portfolio.projects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-64 object-cover"
                  />
                )}
                <div className="p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">{project.title}</h2>
                  {project.description && (
                    <p className="text-lg text-gray-600 mb-4">{project.description}</p>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
                    >
                      <FiGithub size={20} />
                      View Repository
                      <FiExternalLink size={16} />
                    </a>
                  )}

                  {project.blocks.length > 0 && (
                    <div className="mt-6 border-t pt-6">
                      {project.blocks.map((block) => (
                        <BlockRenderer key={block.id} block={block} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>Created with Portfolio Builder</p>
        </div>
      </footer>
    </div>
  )
}
