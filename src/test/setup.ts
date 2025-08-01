import "@testing-library/jest-dom"
import { vi } from "vitest"

window.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}))

window.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}))

vi.mock("rickAndMortyApp/rickAndMortyApp", () => ({
  default: () => "Mocked Rick and Morty Component",
}))

vi.mock("pokemonApp/pokemonApp", () => ({
  default: () => "Mocked Pokemon Component",
}))
