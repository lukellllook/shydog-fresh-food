import Taro from '@tarojs/taro'
import type { RecipeEntry } from '../utils/nutrition'
import { ingredientMap } from '../data/ingredients'
import type { ActivityLevel, Gender } from '../utils/dog'

const PETS_KEY = 'sma_fresh_pets'
const RECIPE_KEY = 'sma_fresh_recipe'
const ACTIVE_PET_KEY = 'sma_fresh_active_pet'
const SAVED_RECIPE_KEY = 'sma_fresh_saved_recipe'

export interface Pet {
  id: string
  name: string
  avatar: string
  breed: string
  gender: Gender
  birthDate: string
  weight: number
  activity: ActivityLevel
  neutered: boolean
  notes: string
  forbiddenIngredientIds: string[]
  createdAt: number
  updatedAt: number
}

export const AVATAR_OPTIONS = ['🐶', '🐕', '🦮', '🐩', '🐾', '🦴', '🐕‍🦺', '🐺']

export interface SavedRecipe {
  entries: RecipeEntry[]
  days: number
  savedAt: number
}

export const DEFAULT_RECIPE: RecipeEntry[] = []

// 舊版預設配方，載入時若資料仍是它，自動清空為空白菜單
const LEGACY_DEFAULT_RECIPES: RecipeEntry[][] = [
  [
    { ingredientId: 'ing-002', grams: 355 },
    { ingredientId: 'ing-082', grams: 119 },
    { ingredientId: 'ing-051', grams: 58 },
    { ingredientId: 'ing-035', grams: 63 },
    { ingredientId: 'ing-031', grams: 8 },
    { ingredientId: 'ing-117', grams: 4 },
    { ingredientId: 'ing-095', grams: 1 },
  ],
  [
    { ingredientId: 'ing-002', grams: 1290 },
    { ingredientId: 'ing-082', grams: 433 },
    { ingredientId: 'ing-051', grams: 210 },
    { ingredientId: 'ing-035', grams: 230 },
    { ingredientId: 'ing-031', grams: 30 },
    { ingredientId: 'ing-117', grams: 13 },
    { ingredientId: 'ing-095', grams: 5 },
  ],
]

function isLegacyDefaultRecipe(entries: RecipeEntry[]): boolean {
  return LEGACY_DEFAULT_RECIPES.some(
    (recipe) =>
      entries.length === recipe.length &&
      entries.every(
        (entry, index) =>
          entry.ingredientId === recipe[index].ingredientId && entry.grams === recipe[index].grams
      )
  )
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function normalizePet(raw: any): Pet | null {
  if (!raw || typeof raw !== 'object' || !raw.id || !raw.name) return null
  const gender: Gender = raw.gender === 'female' ? 'female' : 'male'
  const activity: ActivityLevel =
    raw.activity === 'low' || raw.activity === 'high' ? raw.activity : 'medium'
  return {
    id: String(raw.id),
    name: String(raw.name),
    avatar: typeof raw.avatar === 'string' && raw.avatar ? raw.avatar : '🐶',
    breed: typeof raw.breed === 'string' ? raw.breed : '',
    gender,
    birthDate: typeof raw.birthDate === 'string' ? raw.birthDate : '',
    weight: Number(raw.weight) > 0 ? Number(raw.weight) : 0,
    activity,
    neutered: Boolean(raw.neutered),
    notes: typeof raw.notes === 'string' ? raw.notes : '',
    forbiddenIngredientIds: Array.isArray(raw.forbiddenIngredientIds)
      ? Array.from(
          new Set<string>(
            raw.forbiddenIngredientIds.filter(
              (id: any): id is string => typeof id === 'string' && Boolean(ingredientMap[id])
            )
          )
        )
      : [],
    createdAt: Number(raw.createdAt) || Date.now(),
    updatedAt: Number(raw.updatedAt) || Date.now(),
  }
}

export function listPets(): Pet[] {
  try {
    const raw = Taro.getStorageSync(PETS_KEY)
    if (!Array.isArray(raw)) return []
    return raw
      .map(normalizePet)
      .filter((pet): pet is Pet => pet !== null)
      .sort((a, b) => b.createdAt - a.createdAt)
  } catch {
    return []
  }
}

function persist(pets: Pet[]): void {
  try {
    Taro.setStorageSync(PETS_KEY, pets)
  } catch (error) {
    console.error('Failed to persist pets', error)
  }
}

export function getPet(id: string): Pet | undefined {
  return listPets().find((pet) => pet.id === id)
}

export function upsertPet(pet: Pet): Pet {
  const now = Date.now()
  const next: Pet = { ...pet, updatedAt: now }
  const pets = listPets()
  const index = pets.findIndex((item) => item.id === pet.id)
  if (index >= 0) {
    pets[index] = next
  } else {
    next.createdAt = pet.createdAt || now
    pets.unshift(next)
  }
  persist(pets)
  return next
}

export function deletePet(id: string): void {
  persist(listPets().filter((pet) => pet.id !== id))
  if (loadActivePetId() === id) saveActivePetId('')
}

export function createPetDraft(): Pet {
  const now = Date.now()
  return {
    id: makeId(),
    name: '',
    avatar: AVATAR_OPTIONS[0],
    breed: '',
    gender: 'male',
    birthDate: '',
    weight: 0,
    activity: 'medium',
    neutered: false,
    notes: '',
    forbiddenIngredientIds: [],
    createdAt: now,
    updatedAt: now,
  }
}

export function loadActivePetId(): string {
  try {
    const raw = Taro.getStorageSync(ACTIVE_PET_KEY)
    return typeof raw === 'string' ? raw : ''
  } catch {
    return ''
  }
}

export function saveActivePetId(id: string): void {
  try {
    Taro.setStorageSync(ACTIVE_PET_KEY, id)
  } catch (error) {
    console.error('Failed to persist active pet', error)
  }
}

function sanitizeEntries(raw: any[]): RecipeEntry[] {
  return raw
    .filter(
      (entry: any) =>
        entry &&
        typeof entry.ingredientId === 'string' &&
        Boolean(ingredientMap[entry.ingredientId]) &&
        Number.isFinite(Number(entry.grams)) &&
        Number(entry.grams) >= 0
    )
    .map((entry: any) => ({
      ingredientId: entry.ingredientId,
      grams: Number(entry.grams),
    }))
}

export function loadRecipe(): RecipeEntry[] {
  try {
    const raw = Taro.getStorageSync(RECIPE_KEY)
    if (!Array.isArray(raw)) return DEFAULT_RECIPE
    const entries = sanitizeEntries(raw)
    if (isLegacyDefaultRecipe(entries)) {
      saveRecipe(DEFAULT_RECIPE)
      return DEFAULT_RECIPE
    }
    return entries
  } catch {
    return DEFAULT_RECIPE
  }
}

export function saveRecipe(entries: RecipeEntry[]): void {
  try {
    Taro.setStorageSync(RECIPE_KEY, entries)
  } catch (error) {
    console.error('Failed to persist recipe', error)
  }
}

export function loadSavedRecipe(): SavedRecipe | null {
  try {
    const raw = Taro.getStorageSync(SAVED_RECIPE_KEY)
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.entries)) return null
    const entries = sanitizeEntries(raw.entries)
    if (!entries.length) return null
    const days = Number(raw.days)
    return {
      entries,
      days: Number.isFinite(days) && days > 0 ? days : 1,
      savedAt: Number(raw.savedAt) || 0,
    }
  } catch {
    return null
  }
}

export function saveSavedRecipe(entries: RecipeEntry[], days: number): SavedRecipe | null {
  const clean = sanitizeEntries(entries)
  if (!clean.length) return null
  const next: SavedRecipe = {
    entries: clean,
    days: Number.isFinite(days) && days > 0 ? days : 1,
    savedAt: Date.now(),
  }
  try {
    Taro.setStorageSync(SAVED_RECIPE_KEY, next)
    return next
  } catch (error) {
    console.error('Failed to persist saved recipe', error)
    return null
  }
}
