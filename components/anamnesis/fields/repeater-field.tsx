"use client"

import * as React from "react"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { useFieldValue } from "../form-context"

interface RepeaterFieldProps<T extends { id: string }> {
  path: string
  label?: string
  addLabel?: string
  emptyMessage?: string
  createItem: () => T
  renderItem: (item: T, index: number, update: (patch: Partial<T>) => void) => React.ReactNode
  className?: string
}

export function RepeaterField<T extends { id: string }>({
  path,
  label,
  addLabel = "Adicionar",
  emptyMessage = "Nenhum item adicionado.",
  createItem,
  renderItem,
  className,
}: RepeaterFieldProps<T>) {
  const [items, setItems] = useFieldValue<T[]>(path)
  const list = items ?? []

  const addItem = () => setItems([...list, createItem()])
  const removeItem = (index: number) => setItems(list.filter((_, i) => i !== index))
  const updateItem = (index: number, patch: Partial<T>) => {
    setItems(list.map((item, i) => (i === index ? { ...item, ...patch } : item)))
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {label && <Label>{label}</Label>}
      {list.length === 0 && <p className="text-sm text-muted-foreground">{emptyMessage}</p>}
      {list.map((item, index) => (
        <div key={item.id} className="flex items-start gap-2 rounded-lg border border-border p-3">
          <div className="flex-1">{renderItem(item, index, (patch) => updateItem(index, patch))}</div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={() => removeItem(index)}
            aria-label="Remover item"
          >
            <Trash2 />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addItem} className="self-start">
        <Plus />
        {addLabel}
      </Button>
    </div>
  )
}
