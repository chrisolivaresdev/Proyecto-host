"use client"

import type React from "react"
import { createContext, useContext, useState, type ReactNode } from "react"

export type ViewType = "home" | "rickAndMorty" | "pokemon"

interface AppContextType {
  currentView: ViewType
  setCurrentView: (view: ViewType) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

interface AppProviderProps {
  children: ReactNode
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [currentView, setCurrentView] = useState<ViewType>("home")

  return <AppContext.Provider value={{ currentView, setCurrentView }}>{children}</AppContext.Provider>
}

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider")
  }
  return context
}
