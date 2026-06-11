"use client"

import * as React from "react"

import { getPath, setPath } from "@/lib/object-path"
import type { AnamnesisData } from "@/lib/types"

interface AnamnesisFormContextValue {
  data: AnamnesisData
  setField: (path: string, value: unknown) => void
  setData: (data: AnamnesisData) => void
}

const AnamnesisFormContext = React.createContext<AnamnesisFormContextValue | null>(null)

type Action =
  | { type: "SET_FIELD"; path: string; value: unknown }
  | { type: "SET_DATA"; data: AnamnesisData }

function reducer(state: AnamnesisData, action: Action): AnamnesisData {
  switch (action.type) {
    case "SET_FIELD":
      return setPath(state, action.path, action.value)
    case "SET_DATA":
      return action.data
    default:
      return state
  }
}

export function AnamnesisFormProvider({
  initialData,
  onChange,
  children,
}: {
  initialData: AnamnesisData
  onChange?: (data: AnamnesisData) => void
  children: React.ReactNode
}) {
  const [data, dispatch] = React.useReducer(reducer, initialData)

  const setField = React.useCallback((path: string, value: unknown) => {
    dispatch({ type: "SET_FIELD", path, value })
  }, [])

  const setData = React.useCallback((data: AnamnesisData) => {
    dispatch({ type: "SET_DATA", data })
  }, [])

  const onChangeRef = React.useRef(onChange)
  React.useEffect(() => {
    onChangeRef.current = onChange
  })

  React.useEffect(() => {
    onChangeRef.current?.(data)
  }, [data])

  const value = React.useMemo(
    () => ({ data, setField, setData }),
    [data, setField, setData]
  )

  return (
    <AnamnesisFormContext.Provider value={value}>
      {children}
    </AnamnesisFormContext.Provider>
  )
}

export function useAnamnesisForm() {
  const ctx = React.useContext(AnamnesisFormContext)
  if (!ctx) {
    throw new Error("useAnamnesisForm deve ser usado dentro de AnamnesisFormProvider")
  }
  return ctx
}

export function useFieldValue<T = unknown>(path: string): [T | undefined, (value: T) => void] {
  const { data, setField } = useAnamnesisForm()
  const value = getPath<T>(data, path)
  const setValue = React.useCallback((value: T) => setField(path, value), [path, setField])
  return [value, setValue]
}
