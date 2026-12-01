import type { Dict } from '../i18n/locales/zh-TW'
import type { IngredientCategory } from './ingredients'

export const CATEGORY_ORDER: IngredientCategory[] = [
  'meat',
  'organ',
  'fish',
  'egg',
  'starch',
  'vegetable',
  'oil',
  'seed',
  'soy',
  'supplement',
  'fruit',
]

export const CATEGORY_ICON: Record<IngredientCategory, string> = {
  meat: '🥩',
  organ: '🍖',
  fish: '🐟',
  egg: '🥚',
  starch: '🍠',
  vegetable: '🥬',
  oil: '🫒',
  seed: '🌰',
  soy: '🫘',
  supplement: '🦴',
  fruit: '🍎',
}

export const CATEGORY_LABEL_KEYS: Record<IngredientCategory, keyof Dict> = {
  meat: 'categoryMeat',
  organ: 'categoryOrgan',
  fish: 'categoryFish',
  egg: 'categoryEgg',
  starch: 'categoryStarch',
  vegetable: 'categoryVegetable',
  oil: 'categoryOil',
  seed: 'categorySeed',
  soy: 'categorySoy',
  supplement: 'categorySupplement',
  fruit: 'categoryFruit',
}
