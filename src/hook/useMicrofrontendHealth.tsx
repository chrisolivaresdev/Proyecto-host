"use client"

import { useState, useEffect } from "react"

interface MicrofrontendStatus {
  rickAndMorty: boolean
  pokemon: boolean
}

export const useMicrofrontendHealth = () => {
  const [status, setStatus] = useState<MicrofrontendStatus>({
    rickAndMorty: true,
    pokemon: true,
  })

  const checkMicrofrontendHealth = async (name: string, loader: () => Promise<any>) => {
    try {
      await loader()
      return true
    } catch (error) {
      console.warn(`Microfrontend ${name} is not available:`, error)
      return false
    }
  }

  const checkAllMicrofrontends = async () => {
    const [rickAndMortyStatus, pokemonStatus] = await Promise.allSettled([
      // @ts-ignore
      checkMicrofrontendHealth("rickAndMorty", () => import("rickAndMortyApp/rickAndMortyApp")),
      // @ts-ignore
      checkMicrofrontendHealth("pokemon", () => import("pokemonApp/pokemonApp")),
    ])

    setStatus({
      rickAndMorty: rickAndMortyStatus.status === "fulfilled" && rickAndMortyStatus.value,
      pokemon: pokemonStatus.status === "fulfilled" && pokemonStatus.value,
    })
  }

  useEffect(() => {
    checkAllMicrofrontends()
  }, [])

  return {
    status,
    refresh: checkAllMicrofrontends,
  }
}
