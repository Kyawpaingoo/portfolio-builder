import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { portfolioId, title, description, githubUrl, imageUrl } = body

    if (!portfolioId || !title) {
      return NextResponse.json({ error: "Portfolio ID and title are required" }, { status: 400 })
    }

    // Verify portfolio ownership
    const portfolio = await prisma.portfolio.findUnique({
      where: { id: portfolioId }
    })

    if (!portfolio || portfolio.userId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get the highest order number
    const lastProject = await prisma.project.findFirst({
      where: { portfolioId },
      orderBy: { order: "desc" }
    })

    const project = await prisma.project.create({
      data: {
        title,
        description,
        githubUrl,
        imageUrl,
        portfolioId,
        order: (lastProject?.order ?? -1) + 1,
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error("Error creating project:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
