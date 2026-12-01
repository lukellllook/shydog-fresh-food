import type { Lang } from '../i18n/types'

export type IngredientCategory =
  | 'meat'
  | 'organ'
  | 'fish'
  | 'egg'
  | 'starch'
  | 'vegetable'
  | 'oil'
  | 'seed'
  | 'soy'
  | 'supplement'
  | 'fruit'

export interface Ingredient {
  id: string
  category: IngredientCategory
  names: Record<Lang, string>
  kcal: number
  protein: number
  fat: number
  carbs: number
  fiber: number
  water: number
  calcium: number
  phosphorus: number
}

export const ingredients: Ingredient[] = [
  {
    id: 'ing-001',
    category: 'meat',
    names: { 'zh-TW': "鴕鳥肉", 'zh-CN': "鸵鸟肉", en: "Ostrich meat" },
    kcal: 115, protein: 24.5, fat: 2, carbs: 0, fiber: 0, water: 73, calcium: 6, phosphorus: 210
  },
  {
    id: 'ing-002',
    category: 'meat',
    names: { 'zh-TW': "雞胸肉", 'zh-CN': "鸡胸肉", en: "Chicken breast" },
    kcal: 119, protein: 23.3, fat: 3.6, carbs: 0, fiber: 0, water: 74, calcium: 5, phosphorus: 216
  },
  {
    id: 'ing-003',
    category: 'meat',
    names: { 'zh-TW': "雞腿肉", 'zh-CN': "鸡腿肉", en: "Chicken thigh" },
    kcal: 120, protein: 20, fat: 4, carbs: 0, fiber: 0, water: 75, calcium: 10, phosphorus: 170
  },
  {
    id: 'ing-004',
    category: 'meat',
    names: { 'zh-TW': "鴨胸肉（去皮）", 'zh-CN': "鸭胸肉（去皮）", en: "Duck breast (skinless)" },
    kcal: 130, protein: 25, fat: 4, carbs: 0, fiber: 0, water: 75, calcium: 10, phosphorus: 250
  },
  {
    id: 'ing-005',
    category: 'meat',
    names: { 'zh-TW': "豬絞肉", 'zh-CN': "猪绞肉", en: "Ground pork" },
    kcal: 259, protein: 17, fat: 20, carbs: 0, fiber: 0, water: 62, calcium: 10, phosphorus: 150
  },
  {
    id: 'ing-006',
    category: 'meat',
    names: { 'zh-TW': "豬里肌", 'zh-CN': "猪里肌", en: "Pork tenderloin" },
    kcal: 139, protein: 22, fat: 5.4, carbs: 0, fiber: 0, water: 72, calcium: 1, phosphorus: 230
  },
  {
    id: 'ing-007',
    category: 'meat',
    names: { 'zh-TW': "豬梅花", 'zh-CN': "猪梅花", en: "Pork shoulder" },
    kcal: 200, protein: 17, fat: 15, carbs: 0, fiber: 0, water: 67, calcium: 5, phosphorus: 160
  },
  {
    id: 'ing-008',
    category: 'meat',
    names: { 'zh-TW': "豬五花", 'zh-CN': "猪五花", en: "Pork belly" },
    kcal: 350, protein: 15, fat: 33, carbs: 0, fiber: 0, water: 51, calcium: 5, phosphorus: 120
  },
  {
    id: 'ing-009',
    category: 'meat',
    names: { 'zh-TW': "牛絞肉", 'zh-CN': "牛绞肉", en: "Ground beef" },
    kcal: 250, protein: 20, fat: 22, carbs: 0, fiber: 0, water: 65, calcium: 15, phosphorus: 198
  },
  {
    id: 'ing-010',
    category: 'meat',
    names: { 'zh-TW': "牛腱", 'zh-CN': "牛腱", en: "Beef shank" },
    kcal: 120, protein: 20, fat: 4, carbs: 0, fiber: 0, water: 75, calcium: 5, phosphorus: 180
  },
  {
    id: 'ing-011',
    category: 'meat',
    names: { 'zh-TW': "牛腱肉", 'zh-CN': "牛腱肉", en: "Beef shank (lean)" },
    kcal: 135, protein: 22, fat: 5, carbs: 0, fiber: 0, water: 75, calcium: 10, phosphorus: 250
  },
  {
    id: 'ing-012',
    category: 'meat',
    names: { 'zh-TW': "牛肋條", 'zh-CN': "牛肋条", en: "Beef ribs" },
    kcal: 259, protein: 16, fat: 20, carbs: 0, fiber: 0, water: 63, calcium: 5, phosphorus: 150
  },
  {
    id: 'ing-013',
    category: 'meat',
    names: { 'zh-TW': "牛排", 'zh-CN': "牛排", en: "Beef steak" },
    kcal: 200, protein: 19, fat: 13, carbs: 0, fiber: 0, water: 67, calcium: 10, phosphorus: 180
  },
  {
    id: 'ing-014',
    category: 'organ',
    names: { 'zh-TW': "牛肝", 'zh-CN': "牛肝", en: "Beef liver" },
    kcal: 135, protein: 20, fat: 4, carbs: 3.9, fiber: 0, water: 71, calcium: 5, phosphorus: 350
  },
  {
    id: 'ing-015',
    category: 'meat',
    names: { 'zh-TW': "牛筋", 'zh-CN': "牛筋", en: "Beef tendon" },
    kcal: 157, protein: 36.7, fat: 0.5, carbs: 0, fiber: 0, water: 62, calcium: 9, phosphorus: 14
  },
  {
    id: 'ing-016',
    category: 'meat',
    names: { 'zh-TW': "羊肉(去脂)", 'zh-CN': "羊肉(去脂)", en: "Lean lamb" },
    kcal: 170, protein: 20, fat: 10, carbs: 0, fiber: 0, water: 72, calcium: 15, phosphorus: 220
  },
  {
    id: 'ing-017',
    category: 'fish',
    names: { 'zh-TW': "鮭魚", 'zh-CN': "鲑鱼", en: "Salmon" },
    kcal: 220, protein: 24, fat: 15, carbs: 0, fiber: 0, water: 79, calcium: 15, phosphorus: 300
  },
  {
    id: 'ing-018',
    category: 'fish',
    names: { 'zh-TW': "鯖魚", 'zh-CN': "鲭鱼", en: "Mackerel" },
    kcal: 280, protein: 22, fat: 25, carbs: 0, fiber: 0, water: 65, calcium: 20, phosphorus: 350
  },
  {
    id: 'ing-019',
    category: 'fish',
    names: { 'zh-TW': "鱈魚", 'zh-CN': "鳕鱼", en: "Cod" },
    kcal: 100, protein: 20, fat: 1.5, carbs: 0, fiber: 0, water: 82, calcium: 20, phosphorus: 220
  },
  {
    id: 'ing-020',
    category: 'fish',
    names: { 'zh-TW': "秋刀魚", 'zh-CN': "秋刀鱼", en: "Pacific saury" },
    kcal: 315, protein: 19, fat: 26, carbs: 0, fiber: 0, water: 60, calcium: 20, phosphorus: 300
  },
  {
    id: 'ing-021',
    category: 'fish',
    names: { 'zh-TW': "吻仔魚", 'zh-CN': "吻仔鱼", en: "Whitebait" },
    kcal: 110, protein: 19, fat: 2, carbs: 0, fiber: 0, water: 85, calcium: 550, phosphorus: 250
  },
  {
    id: 'ing-022',
    category: 'fish',
    names: { 'zh-TW': "蛤蠣", 'zh-CN': "蛤蛎", en: "Clam" },
    kcal: 55, protein: 9, fat: 0.6, carbs: 2.5, fiber: 0, water: 82, calcium: 85, phosphorus: 160
  },
  {
    id: 'ing-023',
    category: 'fish',
    names: { 'zh-TW': "丁香魚", 'zh-CN': "丁香鱼", en: "Silver-stripe herring" },
    kcal: 95, protein: 18.2, fat: 2.5, carbs: 0, fiber: 0, water: 78, calcium: 180, phosphorus: 250
  },
  {
    id: 'ing-024',
    category: 'egg',
    names: { 'zh-TW': "雞蛋", 'zh-CN': "鸡蛋", en: "Egg" },
    kcal: 150, protein: 13.5, fat: 11, carbs: 0.5, fiber: 0, water: 75, calcium: 60, phosphorus: 250
  },
  {
    id: 'ing-025',
    category: 'egg',
    names: { 'zh-TW': "蛋黃", 'zh-CN': "蛋黄", en: "Egg yolk" },
    kcal: 320, protein: 16.5, fat: 28, carbs: 0.5, fiber: 0, water: 59, calcium: 140, phosphorus: 550
  },
  {
    id: 'ing-026',
    category: 'egg',
    names: { 'zh-TW': "蛋白", 'zh-CN': "蛋白", en: "Egg white" },
    kcal: 60, protein: 11.5, fat: 0.1, carbs: 0.5, fiber: 0, water: 87, calcium: 10, phosphorus: 20
  },
  {
    id: 'ing-027',
    category: 'egg',
    names: { 'zh-TW': "鵪鶉蛋", 'zh-CN': "鹌鹑蛋", en: "Quail egg" },
    kcal: 170, protein: 13.5, fat: 13, carbs: 1, fiber: 0, water: 75, calcium: 70, phosphorus: 250
  },
  {
    id: 'ing-028',
    category: 'organ',
    names: { 'zh-TW': "雞肝", 'zh-CN': "鸡肝", en: "Chicken liver" },
    kcal: 121, protein: 18.8, fat: 4.8, carbs: 2.7, fiber: 0, water: 74, calcium: 13, phosphorus: 190
  },
  {
    id: 'ing-029',
    category: 'organ',
    names: { 'zh-TW': "雞心", 'zh-CN': "鸡心", en: "Chicken heart" },
    kcal: 150, protein: 15, fat: 10, carbs: 0.1, fiber: 0, water: 73, calcium: 10, phosphorus: 180
  },
  {
    id: 'ing-030',
    category: 'organ',
    names: { 'zh-TW': "雞胗", 'zh-CN': "鸡胗", en: "Chicken gizzard" },
    kcal: 95, protein: 18, fat: 2, carbs: 0.6, fiber: 0, water: 78, calcium: 10, phosphorus: 150
  },
  {
    id: 'ing-031',
    category: 'organ',
    names: { 'zh-TW': "鴨肝", 'zh-CN': "鸭肝", en: "Duck liver" },
    kcal: 140, protein: 21, fat: 7.5, carbs: 2, fiber: 0, water: 75, calcium: 10, phosphorus: 350
  },
  {
    id: 'ing-032',
    category: 'organ',
    names: { 'zh-TW': "豬肝", 'zh-CN': "猪肝", en: "Pork liver" },
    kcal: 130, protein: 20, fat: 4, carbs: 2, fiber: 0, water: 73, calcium: 6, phosphorus: 280
  },
  {
    id: 'ing-033',
    category: 'starch',
    names: { 'zh-TW': "地瓜", 'zh-CN': "地瓜", en: "Sweet potato" },
    kcal: 110, protein: 2, fat: 0.5, carbs: 25, fiber: 3.5, water: 75, calcium: 30, phosphorus: 60
  },
  {
    id: 'ing-034',
    category: 'starch',
    names: { 'zh-TW': "南瓜", 'zh-CN': "南瓜", en: "Pumpkin" },
    kcal: 35, protein: 1.5, fat: 0.2, carbs: 8, fiber: 2.5, water: 93.7, calcium: 20, phosphorus: 45
  },
  {
    id: 'ing-035',
    category: 'starch',
    names: { 'zh-TW': "馬鈴薯", 'zh-CN': "马铃薯", en: "Potato" },
    kcal: 85, protein: 2.5, fat: 0.2, carbs: 19, fiber: 2, water: 80, calcium: 15, phosphorus: 60
  },
  {
    id: 'ing-036',
    category: 'starch',
    names: { 'zh-TW': "山藥", 'zh-CN': "山药", en: "Yam" },
    kcal: 120, protein: 3, fat: 0.5, carbs: 28, fiber: 6, water: 75, calcium: 30, phosphorus: 70
  },
  {
    id: 'ing-037',
    category: 'starch',
    names: { 'zh-TW': "蓮藕", 'zh-CN': "莲藕", en: "Lotus root" },
    kcal: 65, protein: 1.6, fat: 0.1, carbs: 16, fiber: 1.4, water: 81, calcium: 25, phosphorus: 45
  },
  {
    id: 'ing-038',
    category: 'starch',
    names: { 'zh-TW': "糙米", 'zh-CN': "糙米", en: "Brown rice" },
    kcal: 370, protein: 8.5, fat: 3, carbs: 78, fiber: 3.5, water: 10, calcium: 15, phosphorus: 350
  },
  {
    id: 'ing-039',
    category: 'starch',
    names: { 'zh-TW': "燕麥", 'zh-CN': "燕麦", en: "Oats" },
    kcal: 400, protein: 16, fat: 8, carbs: 68, fiber: 12, water: 10, calcium: 60, phosphorus: 500
  },
  {
    id: 'ing-040',
    category: 'starch',
    names: { 'zh-TW': "糙薏仁", 'zh-CN': "糙薏仁", en: "Brown coix seed" },
    kcal: 390, protein: 14, fat: 4, carbs: 75, fiber: 6, water: 10, calcium: 30, phosphorus: 350
  },
  {
    id: 'ing-041',
    category: 'starch',
    names: { 'zh-TW': "小米", 'zh-CN': "小米", en: "Millet" },
    kcal: 390, protein: 12, fat: 5, carbs: 75, fiber: 10, water: 10, calcium: 30, phosphorus: 300
  },
  {
    id: 'ing-042',
    category: 'starch',
    names: { 'zh-TW': "黃豆粉", 'zh-CN': "黄豆粉", en: "Soy flour" },
    kcal: 450, protein: 45, fat: 22, carbs: 30, fiber: 20, water: 8, calcium: 300, phosphorus: 650
  },
  {
    id: 'ing-043',
    category: 'starch',
    names: { 'zh-TW': "紅藜", 'zh-CN': "红藜", en: "Red quinoa" },
    kcal: 370, protein: 16, fat: 8, carbs: 65, fiber: 15, water: 10, calcium: 150, phosphorus: 500
  },
  {
    id: 'ing-044',
    category: 'starch',
    names: { 'zh-TW': "椰子粉", 'zh-CN': "椰子粉", en: "Coconut flour" },
    kcal: 450, protein: 15, fat: 10, carbs: 50, fiber: 35, water: 0, calcium: 20, phosphorus: 200
  },
  {
    id: 'ing-045',
    category: 'starch',
    names: { 'zh-TW': "南瓜粉", 'zh-CN': "南瓜粉", en: "Pumpkin powder" },
    kcal: 350, protein: 10, fat: 5, carbs: 18.2, fiber: 35, water: 0, calcium: 50, phosphorus: 250
  },
  {
    id: 'ing-046',
    category: 'starch',
    names: { 'zh-TW': "胡蘿蔔粉", 'zh-CN': "胡萝卜粉", en: "Carrot powder" },
    kcal: 350, protein: 8, fat: 1, carbs: 12.7, fiber: 4.2, water: 0, calcium: 80, phosphorus: 100
  },
  {
    id: 'ing-047',
    category: 'starch',
    names: { 'zh-TW': "乾燥地瓜粉", 'zh-CN': "干燥地瓜粉", en: "Dried sweet potato powder" },
    kcal: 350, protein: 2, fat: 0.5, carbs: 80, fiber: 5, water: 0, calcium: 20, phosphorus: 60
  },
  {
    id: 'ing-048',
    category: 'starch',
    names: { 'zh-TW': "紫薯粉", 'zh-CN': "紫薯粉", en: "Purple sweet potato powder" },
    kcal: 370, protein: 5, fat: 0.5, carbs: 85, fiber: 3, water: 0, calcium: 20, phosphorus: 60
  },
  {
    id: 'ing-049',
    category: 'vegetable',
    names: { 'zh-TW': "紅蘿蔔", 'zh-CN': "红萝卜", en: "Carrot" },
    kcal: 45, protein: 1, fat: 0.3, carbs: 10, fiber: 3, water: 90, calcium: 35, phosphorus: 40
  },
  {
    id: 'ing-050',
    category: 'vegetable',
    names: { 'zh-TW': "青花菜", 'zh-CN': "青花菜", en: "Broccoli" },
    kcal: 35, protein: 3, fat: 0.5, carbs: 7, fiber: 3.5, water: 92, calcium: 35, phosphorus: 70
  },
  {
    id: 'ing-051',
    category: 'vegetable',
    names: { 'zh-TW': "花椰菜", 'zh-CN': "花椰菜", en: "Cauliflower" },
    kcal: 30, protein: 2.5, fat: 0.3, carbs: 6, fiber: 2.5, water: 93, calcium: 25, phosphorus: 55
  },
  {
    id: 'ing-052',
    category: 'vegetable',
    names: { 'zh-TW': "四季豆", 'zh-CN': "四季豆", en: "Green beans" },
    kcal: 40, protein: 2.5, fat: 0.3, carbs: 9, fiber: 4, water: 90, calcium: 50, phosphorus: 60
  },
  {
    id: 'ing-053',
    category: 'vegetable',
    names: { 'zh-TW': "高麗菜", 'zh-CN': "高丽菜", en: "Cabbage" },
    kcal: 25, protein: 1.5, fat: 0.2, carbs: 5, fiber: 2.5, water: 94, calcium: 40, phosphorus: 35
  },
  {
    id: 'ing-054',
    category: 'vegetable',
    names: { 'zh-TW': "小黃瓜", 'zh-CN': "小黄瓜", en: "Cucumber" },
    kcal: 20, protein: 0.7, fat: 0.2, carbs: 4, fiber: 1, water: 96, calcium: 20, phosphorus: 30
  },
  {
    id: 'ing-055',
    category: 'vegetable',
    names: { 'zh-TW': "絲瓜", 'zh-CN': "丝瓜", en: "Luffa" },
    kcal: 20, protein: 0.8, fat: 0.2, carbs: 4, fiber: 1, water: 97, calcium: 20, phosphorus: 25
  },
  {
    id: 'ing-056',
    category: 'vegetable',
    names: { 'zh-TW': "芹菜", 'zh-CN': "芹菜", en: "Celery" },
    kcal: 20, protein: 1, fat: 0.2, carbs: 4, fiber: 2, water: 95, calcium: 40, phosphorus: 35
  },
  {
    id: 'ing-057',
    category: 'vegetable',
    names: { 'zh-TW': "秋葵", 'zh-CN': "秋葵", en: "Okra" },
    kcal: 35, protein: 2, fat: 0.3, carbs: 8, fiber: 4, water: 92, calcium: 100, phosphorus: 60
  },
  {
    id: 'ing-058',
    category: 'vegetable',
    names: { 'zh-TW': "櫛瓜", 'zh-CN': "栉瓜", en: "Zucchini" },
    kcal: 20, protein: 1.5, fat: 0.3, carbs: 4, fiber: 1.5, water: 95, calcium: 20, phosphorus: 30
  },
  {
    id: 'ing-059',
    category: 'vegetable',
    names: { 'zh-TW': "甜椒", 'zh-CN': "甜椒", en: "Bell pepper" },
    kcal: 25, protein: 1, fat: 0.2, carbs: 5, fiber: 1.5, water: 92, calcium: 7, phosphorus: 20
  },
  {
    id: 'ing-060',
    category: 'vegetable',
    names: { 'zh-TW': "菠菜", 'zh-CN': "菠菜", en: "Spinach" },
    kcal: 25, protein: 3, fat: 0.5, carbs: 4, fiber: 3, water: 92, calcium: 100, phosphorus: 60
  },
  {
    id: 'ing-061',
    category: 'vegetable',
    names: { 'zh-TW': "萵苣", 'zh-CN': "莴苣", en: "Lettuce" },
    kcal: 20, protein: 1.5, fat: 0.2, carbs: 4, fiber: 1.5, water: 96, calcium: 25, phosphorus: 30
  },
  {
    id: 'ing-062',
    category: 'vegetable',
    names: { 'zh-TW': "香菇", 'zh-CN': "香菇", en: "Shiitake" },
    kcal: 40, protein: 3, fat: 1, carbs: 9, fiber: 3, water: 90, calcium: 10, phosphorus: 40
  },
  {
    id: 'ing-063',
    category: 'vegetable',
    names: { 'zh-TW': "金針菇", 'zh-CN': "金针菇", en: "Enoki mushroom" },
    kcal: 40, protein: 3.5, fat: 0.5, carbs: 8, fiber: 3, water: 92, calcium: 10, phosphorus: 70
  },
  {
    id: 'ing-064',
    category: 'vegetable',
    names: { 'zh-TW': "乾香菇", 'zh-CN': "干香菇", en: "Dried shiitake" },
    kcal: 300, protein: 25, fat: 3, carbs: 60, fiber: 25, water: 15, calcium: 20, phosphorus: 300
  },
  {
    id: 'ing-065',
    category: 'vegetable',
    names: { 'zh-TW': "牛蒡", 'zh-CN': "牛蒡", en: "Burdock" },
    kcal: 75, protein: 2.5, fat: 0.2, carbs: 17, fiber: 6, water: 82, calcium: 50, phosphorus: 60
  },
  {
    id: 'ing-066',
    category: 'vegetable',
    names: { 'zh-TW': "茼蒿", 'zh-CN': "茼蒿", en: "Garland chrysanthemum" },
    kcal: 25, protein: 2, fat: 0.3, carbs: 5, fiber: 2, water: 94, calcium: 50, phosphorus: 30
  },
  {
    id: 'ing-067',
    category: 'vegetable',
    names: { 'zh-TW': "紫甘藍", 'zh-CN': "紫甘蓝", en: "Red cabbage" },
    kcal: 35, protein: 2, fat: 0.2, carbs: 7, fiber: 3, water: 93, calcium: 50, phosphorus: 40
  },
  {
    id: 'ing-068',
    category: 'vegetable',
    names: { 'zh-TW': "青江菜", 'zh-CN': "青江菜", en: "Bok choy (green)" },
    kcal: 20, protein: 1.5, fat: 0.2, carbs: 4, fiber: 1.5, water: 95, calcium: 70, phosphorus: 30
  },
  {
    id: 'ing-069',
    category: 'vegetable',
    names: { 'zh-TW': "紅鳳菜", 'zh-CN': "红凤菜", en: "Red spinach" },
    kcal: 30, protein: 3, fat: 0.3, carbs: 5, fiber: 3, water: 92, calcium: 100, phosphorus: 60
  },
  {
    id: 'ing-070',
    category: 'vegetable',
    names: { 'zh-TW': "毛豆仁", 'zh-CN': "毛豆仁", en: "Edamame" },
    kcal: 140, protein: 12, fat: 7, carbs: 12, fiber: 6, water: 75, calcium: 70, phosphorus: 200
  },
  {
    id: 'ing-071',
    category: 'vegetable',
    names: { 'zh-TW': "胡瓜", 'zh-CN': "胡瓜", en: "Asian cucumber" },
    kcal: 14, protein: 0.7, fat: 0.1, carbs: 3, fiber: 0.6, water: 95.7, calcium: 12, phosphorus: 16
  },
  {
    id: 'ing-072',
    category: 'vegetable',
    names: { 'zh-TW': "豌豆", 'zh-CN': "豌豆", en: "Peas" },
    kcal: 84, protein: 6.1, fat: 0.2, carbs: 14.5, fiber: 5.5, water: 78, calcium: 25, phosphorus: 110
  },
  {
    id: 'ing-073',
    category: 'vegetable',
    names: { 'zh-TW': "空心菜", 'zh-CN': "空心菜", en: "Water spinach" },
    kcal: 20, protein: 2.2, fat: 0.3, carbs: 3.2, fiber: 2.1, water: 91, calcium: 80, phosphorus: 35
  },
  {
    id: 'ing-074',
    category: 'vegetable',
    names: { 'zh-TW': "三日苗", 'zh-CN': "三日苗", en: "Three-day sprouts" },
    kcal: 42, protein: 4.6, fat: 0.7, carbs: 6.6, fiber: 2.6, water: 82.6, calcium: 50, phosphorus: 80
  },
  {
    id: 'ing-075',
    category: 'vegetable',
    names: { 'zh-TW': "青花椰苗", 'zh-CN': "青花椰苗", en: "Broccoli sprouts" },
    kcal: 35, protein: 4, fat: 0.6, carbs: 5, fiber: 3, water: 93, calcium: 44, phosphorus: 71
  },
  {
    id: 'ing-076',
    category: 'vegetable',
    names: { 'zh-TW': "豆苗", 'zh-CN': "豆苗", en: "Pea shoots" },
    kcal: 40, protein: 4.8, fat: 0.7, carbs: 3.8, fiber: 2.3, water: 88, calcium: 35, phosphorus: 75
  },
  {
    id: 'ing-077',
    category: 'vegetable',
    names: { 'zh-TW': "黑木耳", 'zh-CN': "黑木耳", en: "Black fungus" },
    kcal: 24, protein: 1.1, fat: 0.1, carbs: 7.3, fiber: 5.4, water: 90, calcium: 22, phosphorus: 18
  },
  {
    id: 'ing-078',
    category: 'vegetable',
    names: { 'zh-TW': "木耳", 'zh-CN': "木耳", en: "Wood ear" },
    kcal: 25, protein: 1, fat: 0.2, carbs: 6, fiber: 7, water: 94, calcium: 30, phosphorus: 30
  },
  {
    id: 'ing-079',
    category: 'vegetable',
    names: { 'zh-TW': "白木耳", 'zh-CN': "白木耳", en: "White fungus" },
    kcal: 12, protein: 0.5, fat: 0.1, carbs: 4.9, fiber: 5.2, water: 94, calcium: 16, phosphorus: 10
  },
  {
    id: 'ing-080',
    category: 'vegetable',
    names: { 'zh-TW': "紅莧菜", 'zh-CN': "红苋菜", en: "Red amaranth" },
    kcal: 20, protein: 1.9, fat: 0.3, carbs: 4.1, fiber: 1.3, water: 92.5, calcium: 191, phosphorus: 42
  },
  {
    id: 'ing-081',
    category: 'vegetable',
    names: { 'zh-TW': "龍鬚菜", 'zh-CN': "龙须菜", en: "Chayote shoots" },
    kcal: 17, protein: 1.8, fat: 0.2, carbs: 3.2, fiber: 1.9, water: 93, calcium: 25, phosphorus: 45
  },
  {
    id: 'ing-082',
    category: 'vegetable',
    names: { 'zh-TW': "小白菜", 'zh-CN': "小白菜", en: "Bok choy" },
    kcal: 13, protein: 1.3, fat: 0.2, carbs: 2.2, fiber: 0.9, water: 95, calcium: 102, phosphorus: 26
  },
  {
    id: 'ing-083',
    category: 'vegetable',
    names: { 'zh-TW': "油麥菜", 'zh-CN': "油麦菜", en: "A-choy" },
    kcal: 15, protein: 1.3, fat: 0.2, carbs: 2.9, fiber: 1.1, water: 94, calcium: 70, phosphorus: 34
  },
  {
    id: 'ing-084',
    category: 'vegetable',
    names: { 'zh-TW': "蘆筍", 'zh-CN': "芦笋", en: "Asparagus" },
    kcal: 20, protein: 2.2, fat: 0.1, carbs: 3.9, fiber: 2.1, water: 93, calcium: 24, phosphorus: 52
  },
  {
    id: 'ing-085',
    category: 'vegetable',
    names: { 'zh-TW': "豆芽菜", 'zh-CN': "豆芽菜", en: "Bean sprouts" },
    kcal: 30, protein: 3.1, fat: 0.1, carbs: 6.1, fiber: 1.3, water: 90, calcium: 20, phosphorus: 60
  },
  {
    id: 'ing-086',
    category: 'fish',
    names: { 'zh-TW': "蚵仔", 'zh-CN': "蚵仔", en: "Oyster" },
    kcal: 54, protein: 9, fat: 1.6, carbs: 3.8, fiber: 0, water: 84, calcium: 55, phosphorus: 150
  },
  {
    id: 'ing-087',
    category: 'vegetable',
    names: { 'zh-TW': "白蘿蔔", 'zh-CN': "白萝卜", en: "Daikon" },
    kcal: 18, protein: 0.6, fat: 0.1, carbs: 4.1, fiber: 1.1, water: 94, calcium: 23, phosphorus: 20
  },
  {
    id: 'ing-088',
    category: 'vegetable',
    names: { 'zh-TW': "茄子", 'zh-CN': "茄子", en: "Eggplant" },
    kcal: 25, protein: 1, fat: 0.2, carbs: 5.9, fiber: 2.5, water: 92, calcium: 10, phosphorus: 24
  },
  {
    id: 'ing-089',
    category: 'vegetable',
    names: { 'zh-TW': "大番茄", 'zh-CN': "大番茄", en: "Tomato" },
    kcal: 19, protein: 0.8, fat: 0.2, carbs: 4.1, fiber: 1.2, water: 94, calcium: 10, phosphorus: 25
  },
  {
    id: 'ing-090',
    category: 'vegetable',
    names: { 'zh-TW': "青椒", 'zh-CN': "青椒", en: "Green pepper" },
    kcal: 22, protein: 0.9, fat: 0.2, carbs: 4.7, fiber: 1.7, water: 92, calcium: 10, phosphorus: 20
  },
  {
    id: 'ing-091',
    category: 'vegetable',
    names: { 'zh-TW': "冬瓜", 'zh-CN': "冬瓜", en: "Winter melon" },
    kcal: 13, protein: 0.4, fat: 0.2, carbs: 3, fiber: 0.7, water: 96, calcium: 10, phosphorus: 11
  },
  {
    id: 'ing-092',
    category: 'vegetable',
    names: { 'zh-TW': "佛手瓜", 'zh-CN': "佛手瓜", en: "Chayote" },
    kcal: 19, protein: 0.8, fat: 0.1, carbs: 64.5, fiber: 1.7, water: 94, calcium: 15, phosphorus: 20
  },
  {
    id: 'ing-093',
    category: 'oil',
    names: { 'zh-TW': "土雞油", 'zh-CN': "土鸡油", en: "Chicken fat" },
    kcal: 802.7, protein: 0, fat: 89.9, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-094',
    category: 'oil',
    names: { 'zh-TW': "亞麻仁油", 'zh-CN': "亚麻仁油", en: "Flaxseed oil" },
    kcal: 884, protein: 0, fat: 100, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-095',
    category: 'oil',
    names: { 'zh-TW': "橄欖油", 'zh-CN': "橄榄油", en: "Olive oil" },
    kcal: 884, protein: 0, fat: 100, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-096',
    category: 'oil',
    names: { 'zh-TW': "椰子油", 'zh-CN': "椰子油", en: "Coconut oil" },
    kcal: 884, protein: 0, fat: 100, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-097',
    category: 'oil',
    names: { 'zh-TW': "紫蘇油", 'zh-CN': "紫苏油", en: "Perilla oil" },
    kcal: 884, protein: 0, fat: 100, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-098',
    category: 'oil',
    names: { 'zh-TW': "芝麻油", 'zh-CN': "芝麻油", en: "Sesame oil" },
    kcal: 884, protein: 0, fat: 100, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-099',
    category: 'oil',
    names: { 'zh-TW': "魚油", 'zh-CN': "鱼油", en: "Fish oil" },
    kcal: 884, protein: 0, fat: 100, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-100',
    category: 'oil',
    names: { 'zh-TW': "魚肝油", 'zh-CN': "鱼肝油", en: "Cod liver oil" },
    kcal: 884, protein: 0, fat: 100, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 0
  },
  {
    id: 'ing-101',
    category: 'seed',
    names: { 'zh-TW': "亞麻仁籽", 'zh-CN': "亚麻仁籽", en: "Flaxseed" },
    kcal: 550, protein: 20, fat: 45, carbs: 30, fiber: 30, water: 7, calcium: 300, phosphorus: 650
  },
  {
    id: 'ing-102',
    category: 'seed',
    names: { 'zh-TW': "奇亞籽", 'zh-CN': "奇亚籽", en: "Chia seeds" },
    kcal: 550, protein: 18, fat: 32, carbs: 44, fiber: 40, water: 7, calcium: 650, phosphorus: 900
  },
  {
    id: 'ing-103',
    category: 'seed',
    names: { 'zh-TW': "魚乾", 'zh-CN': "鱼干", en: "Dried fish" },
    kcal: 320, protein: 65, fat: 10, carbs: 0, fiber: 0, water: 15, calcium: 2200, phosphorus: 1000
  },
  {
    id: 'ing-104',
    category: 'seed',
    names: { 'zh-TW': "吻仔魚乾", 'zh-CN': "吻仔鱼干", en: "Dried whitebait" },
    kcal: 300, protein: 50, fat: 5, carbs: 0, fiber: 0, water: 20, calcium: 1500, phosphorus: 600
  },
  {
    id: 'ing-105',
    category: 'seed',
    names: { 'zh-TW': "乾燥海帶", 'zh-CN': "干燥海带", en: "Dried kelp" },
    kcal: 150, protein: 10, fat: 1.5, carbs: 50, fiber: 15, water: 15, calcium: 200, phosphorus: 100
  },
  {
    id: 'ing-106',
    category: 'seed',
    names: { 'zh-TW': "柴魚片", 'zh-CN': "柴鱼片", en: "Bonito flakes" },
    kcal: 360, protein: 80, fat: 10, carbs: 0, fiber: 0, water: 15, calcium: 20, phosphorus: 600
  },
  {
    id: 'ing-107',
    category: 'soy',
    names: { 'zh-TW': "豆腐(板)", 'zh-CN': "豆腐(板)", en: "Firm tofu" },
    kcal: 100, protein: 10, fat: 5, carbs: 3, fiber: 2, water: 85, calcium: 200, phosphorus: 150
  },
  {
    id: 'ing-108',
    category: 'soy',
    names: { 'zh-TW': "嫩豆腐", 'zh-CN': "嫩豆腐", en: "Silken tofu" },
    kcal: 70, protein: 7, fat: 3, carbs: 2, fiber: 1, water: 92, calcium: 20, phosphorus: 100
  },
  {
    id: 'ing-109',
    category: 'soy',
    names: { 'zh-TW': "黃豆", 'zh-CN': "黄豆", en: "Soybeans" },
    kcal: 450, protein: 40, fat: 20, carbs: 30, fiber: 20, water: 10, calcium: 250, phosphorus: 650
  },
  {
    id: 'ing-110',
    category: 'soy',
    names: { 'zh-TW': "黑豆", 'zh-CN': "黑豆", en: "Black beans" },
    kcal: 450, protein: 38, fat: 18, carbs: 35, fiber: 22, water: 10, calcium: 280, phosphorus: 650
  },
  {
    id: 'ing-111',
    category: 'soy',
    names: { 'zh-TW': "納豆", 'zh-CN': "纳豆", en: "Natto" },
    kcal: 200, protein: 18, fat: 12, carbs: 12, fiber: 8, water: 65, calcium: 100, phosphorus: 200
  },
  {
    id: 'ing-112',
    category: 'soy',
    names: { 'zh-TW': "豆漿", 'zh-CN': "豆浆", en: "Soy milk" },
    kcal: 40, protein: 4, fat: 2, carbs: 2, fiber: 1, water: 92, calcium: 20, phosphorus: 60
  },
  {
    id: 'ing-113',
    category: 'supplement',
    names: { 'zh-TW': "雞骨粉", 'zh-CN': "鸡骨粉", en: "Chicken bone meal" },
    kcal: 300, protein: 30, fat: 5, carbs: 0, fiber: 0, water: 0, calcium: 15000, phosphorus: 7000
  },
  {
    id: 'ing-114',
    category: 'supplement',
    names: { 'zh-TW': "魚骨粉", 'zh-CN': "鱼骨粉", en: "Fish bone meal" },
    kcal: 300, protein: 30, fat: 5, carbs: 0, fiber: 0, water: 0, calcium: 15000, phosphorus: 7000
  },
  {
    id: 'ing-115',
    category: 'supplement',
    names: { 'zh-TW': "珍珠粉", 'zh-CN': "珍珠粉", en: "Pearl powder" },
    kcal: 10, protein: 0.5, fat: 0, carbs: 0, fiber: 0, water: 0, calcium: 35000, phosphorus: 5
  },
  {
    id: 'ing-116',
    category: 'supplement',
    names: { 'zh-TW': "芝麻粉", 'zh-CN': "芝麻粉", en: "Sesame powder" },
    kcal: 600, protein: 20, fat: 20, carbs: 20, fiber: 10, water: 0, calcium: 800, phosphorus: 600
  },
  {
    id: 'ing-117',
    category: 'supplement',
    names: { 'zh-TW': "蛋殼粉", 'zh-CN': "蛋壳粉", en: "Eggshell powder" },
    kcal: 0, protein: 0, fat: 0, carbs: 0, fiber: 0, water: 0, calcium: 38000, phosphorus: 0
  },
  {
    id: 'ing-118',
    category: 'supplement',
    names: { 'zh-TW': "天然鈣粉", 'zh-CN': "天然钙粉", en: "Natural calcium powder" },
    kcal: 10, protein: 1, fat: 0, carbs: 0, fiber: 0, water: 0, calcium: 30000, phosphorus: 100
  },
  {
    id: 'ing-119',
    category: 'supplement',
    names: { 'zh-TW': "海藻鈣", 'zh-CN': "海藻钙", en: "Seaweed calcium" },
    kcal: 150, protein: 5, fat: 0, carbs: 5, fiber: 0, water: 0, calcium: 35000, phosphorus: 200
  },
  {
    id: 'ing-120',
    category: 'supplement',
    names: { 'zh-TW': "鈣片", 'zh-CN': "钙片", en: "Calcium tablet" },
    kcal: 0, protein: 1, fat: 0, carbs: 0, fiber: 0, water: 0, calcium: 40000, phosphorus: 50
  },
  {
    id: 'ing-121',
    category: 'supplement',
    names: { 'zh-TW': "磷粉", 'zh-CN': "磷粉", en: "Phosphorus powder" },
    kcal: 0, protein: 0, fat: 0, carbs: 0, fiber: 0, water: 0, calcium: 0, phosphorus: 30000
  },
  {
    id: 'ing-122',
    category: 'fruit',
    names: { 'zh-TW': "蘋果（帶皮）", 'zh-CN': "苹果（带皮）", en: "Apple (with skin)" },
    kcal: 60, protein: 0.3, fat: 0.2, carbs: 16, fiber: 3, water: 86, calcium: 10, phosphorus: 20
  },
  {
    id: 'ing-123',
    category: 'fruit',
    names: { 'zh-TW': "藍莓", 'zh-CN': "蓝莓", en: "Blueberry" },
    kcal: 60, protein: 0.8, fat: 0.5, carbs: 16, fiber: 3.5, water: 85, calcium: 10, phosphorus: 15
  },
  {
    id: 'ing-124',
    category: 'fruit',
    names: { 'zh-TW': "香蕉", 'zh-CN': "香蕉", en: "Banana" },
    kcal: 100, protein: 1.2, fat: 0.5, carbs: 25, fiber: 3, water: 76, calcium: 10, phosphorus: 30
  },
  {
    id: 'ing-125',
    category: 'fruit',
    names: { 'zh-TW': "梨子", 'zh-CN': "梨子", en: "Pear" },
    kcal: 60, protein: 0.5, fat: 0.2, carbs: 16, fiber: 3.5, water: 85, calcium: 10, phosphorus: 20
  },
  {
    id: 'ing-126',
    category: 'fruit',
    names: { 'zh-TW': "哈密瓜", 'zh-CN': "哈密瓜", en: "Cantaloupe" },
    kcal: 40, protein: 1, fat: 0.2, carbs: 10, fiber: 1, water: 90, calcium: 20, phosphorus: 20
  },
  {
    id: 'ing-127',
    category: 'fruit',
    names: { 'zh-TW': "草莓", 'zh-CN': "草莓", en: "Strawberry" },
    kcal: 40, protein: 0.8, fat: 0.5, carbs: 8, fiber: 2, water: 92, calcium: 15, phosphorus: 30
  },
  {
    id: 'ing-128',
    category: 'fruit',
    names: { 'zh-TW': "木瓜", 'zh-CN': "木瓜", en: "Papaya" },
    kcal: 45, protein: 0.6, fat: 0.2, carbs: 11, fiber: 2, water: 90, calcium: 25, phosphorus: 20
  },
]

export const ingredientMap: Record<string, Ingredient> = ingredients.reduce((map, item) => {
  map[item.id] = item
  return map
}, {} as Record<string, Ingredient>)
