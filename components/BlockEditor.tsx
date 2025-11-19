"use client"

import { useState } from "react"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { FiGripVertical, FiTrash2, FiImage, FiType, FiCode, FiLink } from "react-icons/fi"

interface Block {
  id: string
  type: string
  content: any
  order: number
}

interface BlockEditorProps {
  blocks: Block[]
  onBlocksChange: (blocks: Block[]) => void
  onAddBlock: (type: string) => void
  onDeleteBlock: (id: string) => void
}

function SortableBlock({
  block,
  onUpdate,
  onDelete,
}: {
  block: Block
  onUpdate: (content: any) => void
  onDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: block.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const content = typeof block.content === "string" ? JSON.parse(block.content) : block.content

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border rounded-lg p-4 mb-3 group hover:shadow-md transition-shadow"
    >
      <div className="flex items-start gap-3">
        <button
          {...attributes}
          {...listeners}
          className="mt-2 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
        >
          <FiGripVertical size={20} />
        </button>

        <div className="flex-1">
          {block.type === "heading" && (
            <input
              type="text"
              value={content.text || ""}
              onChange={(e) => onUpdate({ ...content, text: e.target.value })}
              placeholder="Heading"
              className="text-2xl font-bold w-full border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2"
            />
          )}

          {block.type === "text" && (
            <textarea
              value={content.text || ""}
              onChange={(e) => onUpdate({ ...content, text: e.target.value })}
              placeholder="Enter text..."
              className="w-full min-h-[100px] border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
            />
          )}

          {block.type === "image" && (
            <div>
              <input
                type="url"
                value={content.url || ""}
                onChange={(e) => onUpdate({ ...content, url: e.target.value })}
                placeholder="Image URL"
                className="w-full border rounded px-3 py-2 mb-2"
              />
              {content.url && (
                <img src={content.url} alt="" className="max-w-full rounded" />
              )}
            </div>
          )}

          {block.type === "code" && (
            <div>
              <input
                type="text"
                value={content.language || ""}
                onChange={(e) => onUpdate({ ...content, language: e.target.value })}
                placeholder="Language (e.g., javascript)"
                className="w-full border rounded px-3 py-2 mb-2"
              />
              <textarea
                value={content.code || ""}
                onChange={(e) => onUpdate({ ...content, code: e.target.value })}
                placeholder="Enter code..."
                className="w-full min-h-[150px] font-mono text-sm border rounded px-3 py-2 bg-gray-50"
              />
            </div>
          )}

          {block.type === "github" && (
            <input
              type="url"
              value={content.url || ""}
              onChange={(e) => onUpdate({ ...content, url: e.target.value })}
              placeholder="GitHub repository URL"
              className="w-full border rounded px-3 py-2"
            />
          )}
        </div>

        <button
          onClick={onDelete}
          className="mt-2 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <FiTrash2 size={18} />
        </button>
      </div>
    </div>
  )
}

export default function BlockEditor({
  blocks,
  onBlocksChange,
  onAddBlock,
  onDeleteBlock,
}: BlockEditorProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = blocks.findIndex((b) => b.id === active.id)
      const newIndex = blocks.findIndex((b) => b.id === over.id)

      const newBlocks = arrayMove(blocks, oldIndex, newIndex).map((b, i) => ({
        ...b,
        order: i,
      }))

      onBlocksChange(newBlocks)
    }
  }

  const handleBlockUpdate = (blockId: string, content: any) => {
    const newBlocks = blocks.map((b) =>
      b.id === blockId ? { ...b, content } : b
    )
    onBlocksChange(newBlocks)
  }

  const blockTypes = [
    { type: "heading", icon: FiType, label: "Heading" },
    { type: "text", icon: FiType, label: "Text" },
    { type: "image", icon: FiImage, label: "Image" },
    { type: "code", icon: FiCode, label: "Code" },
    { type: "github", icon: FiLink, label: "GitHub Link" },
  ]

  return (
    <div>
      <div className="mb-4 flex gap-2 flex-wrap">
        {blockTypes.map(({ type, icon: Icon, label }) => (
          <button
            key={type}
            onClick={() => onAddBlock(type)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
          {blocks.map((block) => (
            <SortableBlock
              key={block.id}
              block={block}
              onUpdate={(content) => handleBlockUpdate(block.id, content)}
              onDelete={() => onDeleteBlock(block.id)}
            />
          ))}
        </SortableContext>
      </DndContext>

      {blocks.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed">
          <p className="text-gray-500">No blocks yet. Add your first block above!</p>
        </div>
      )}
    </div>
  )
}
