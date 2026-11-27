export const salesUnits = ['piece', 'kilogram', 'metre', 'square_metre', 'package'] as const;
export type SalesUnit = (typeof salesUnits)[number];

export interface ProductSpecification {
  key: string;
  label: string;
  value: string;
  unit?: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  salesUnit: SalesUnit;
  specifications: ProductSpecification[];
}

export interface CatalogueProduct {
  id: string;
  slug: string;
  categoryId: string;
  name: string;
  variants: ProductVariant[];
}
