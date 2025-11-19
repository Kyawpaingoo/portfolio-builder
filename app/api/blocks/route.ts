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
    const { projectId, type, content } = body

    if (!projectId || !type) {
      return NextResponse.json({ error: "Project ID and type are required" }, { status: 400 })
    }

    // Verify project ownership
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: { portfolio: true }
    })

    if (!project || project.portfolio.userId !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get the highest order number
    const lastBlock = await prisma.block.findFirst({
      where: { projectId },
      orderBy: { order: "desc" }
    })

    const block = await prisma.block.create({
      data: {
        projectId,
        type,
        content: JSON.stringify(content),
        order: (lastBlock?.order ?? -1) + 1,
      }
    })

    return NextResponse.json(block)
  } catch (error) {
    console.error("Error creating block:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { blocks } = body

    if (!blocks || !Array.isArray(blocks)) {
      return NextResponse.json({ error: "Blocks array is required" }, { status: 400 })
    }

    // Update blocks in a transaction
    const updates = await prisma.$transaction(
      blocks.map((block: any) =>
        prisma.block.update({
          where: { id: block.id },
          data: {
            type: block.type,
            content: JSON.stringify(block.content),
            order: block.order,
          }
        })
      )
    )

    return NextResponse.json(updates)
  } catch (error) {
    console.error("Error updating blocks:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
