import Fuse from 'fuse.js';
import type { CatalogueProduct } from '../../types/catalogue';

export function createProductSearchIndex(products: CatalogueProduct[]) {
  return new Fuse(products, {
    includeScore: true,
    threshold: 0.3,
    keys: ['name', 'slug', 'variants.label', 'variants.specifications.label'],
  });
}
