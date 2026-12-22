import { CombinedProduct, ProductState } from "./settings";

export enum OrderBy {
  DATE = "date",
  PRICE = "price",
}

export const ProductStateLabels: Record<ProductState, string> = {
  [ProductState.ACTIVE]: "Disponible",
  [ProductState.PURCHASE_PENDING]: "Achat en cours",
  [ProductState.PURCHASE_COMPLETED]: "Vendu",
  [ProductState.REMOVED]: "Retiré",
};

export const OrderByLabels: Record<OrderBy, string> = {
  [OrderBy.DATE]: "Date",
  [OrderBy.PRICE]: "Prix",
};

export function getProductStatistics(
  products: CombinedProduct[],
): Record<ProductState, number> {
  const stats: Record<ProductState, number> = {
    [ProductState.ACTIVE]: 0,
    [ProductState.PURCHASE_COMPLETED]: 0,
    [ProductState.REMOVED]: 0,
    [ProductState.PURCHASE_PENDING]: 0,
  };

  products.forEach((p) => {
    stats[p.listing.state]++;
  });

  return stats;
}
function getTime(date: string | null): number {
  return new Date(date ?? 0).getTime() || 0;
}

export function filterAndSortProducts(
  products: CombinedProduct[],
  filters: {
    state?: ProductState;
    withDetailsOnly?: boolean;
    query?: string;
  },
  orderBy: OrderBy = OrderBy.DATE,
): CombinedProduct[] {
  let filtered = products.filter((p) => {
    if (filters?.state && p.listing.state !== filters.state) {
      return false;
    }

    if (filters?.query) {
      const queryLower = filters.query.toLowerCase();
      if (
        !p.listing.title.toLowerCase().includes(queryLower) &&
        (!p.detail || !p.detail.description.toLowerCase().includes(queryLower))
      ) {
        return false;
      }
    }
    return true;
  });

  if (orderBy === "date") {
    filtered = filtered.sort(
      // Newest first, unknown dates last.
      (a, b) => getTime(b.listing.date) - getTime(a.listing.date),
    );
  } else if (orderBy === "price") {
    filtered = filtered.sort(
      // Lowest price first, unknown prices last.
      (a, b) =>
        (a.listing.price ?? Number.MAX_VALUE) -
        (b.listing.price ?? Number.MAX_VALUE),
    );
  }

  return filtered;
}
