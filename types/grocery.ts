export interface GroceryItem {
  item: string;
  quantity: string;
}

export interface GroceryCategories {
  proteins: GroceryItem[];
  grains: GroceryItem[];
  vegetables: GroceryItem[];
  fruits: GroceryItem[];
  nuts_seeds: GroceryItem[];
  others: GroceryItem[];
}

export interface GroceryWeekEntry {
  plan_id: string;
  weeks: number[];
  grocery: GroceryCategories;
}

export interface FamilyGroceryMeta {
  servingSize?: string;
  unitNote?: string;
}

export interface FamilyGroceryFile {
  meta: FamilyGroceryMeta;
  weeks: GroceryWeekEntry[];
}
