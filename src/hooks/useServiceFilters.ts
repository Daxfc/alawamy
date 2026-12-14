import { useMemo, useState } from 'react';
import type { ServiceCategory, ServiceFilters, ServiceItem } from '../types/marketplace';

const DEFAULT_FILTERS: ServiceFilters = {
  query: '',
  category: 'all',
  sortBy: 'newest',
  minPrice: '',
  maxPrice: '',
  maxDeliveryDays: '',
  minRating: '',
};

export function useServiceFilters(services: ServiceItem[]) {
  const [filters, setFilters] = useState<ServiceFilters>(DEFAULT_FILTERS);

  const updateFilter = <K extends keyof ServiceFilters>(
    key: K,
    value: ServiceFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const selectCategory = (category: ServiceCategory | 'all') => {
    setFilters((prev) => ({
      ...prev,
      category: prev.category === category ? 'all' : category,
    }));
  };

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const filteredServices = useMemo(() => {
    const queryLower = filters.query.trim().toLowerCase();
    const minPrice = filters.minPrice ? Number(filters.minPrice) : null;
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : null;
    const maxDelivery = filters.maxDeliveryDays ? Number(filters.maxDeliveryDays) : null;
    const minRating = filters.minRating ? Number(filters.minRating) : null;

    const result = services.filter((service) => {
      if (filters.category !== 'all' && service.category !== filters.category) {
        return false;
      }
      if (
        queryLower &&
        !service.title.toLowerCase().includes(queryLower) &&
        !service.description.toLowerCase().includes(queryLower) &&
        !service.category.toLowerCase().includes(queryLower)
      ) {
        return false;
      }
      if (minPrice !== null && service.priceEgp < minPrice) return false;
      if (maxPrice !== null && service.priceEgp > maxPrice) return false;
      if (maxDelivery !== null && service.deliveryDays > maxDelivery) return false;
      if (minRating !== null && service.rating < minRating) return false;
      return true;
    });

    return [...result].sort((a, b) => {
      switch (filters.sortBy) {
        case 'rating-desc':
          return b.rating - a.rating;
        case 'price-asc':
          return a.priceEgp - b.priceEgp;
        case 'price-desc':
          return b.priceEgp - a.priceEgp;
        case 'delivery-asc':
          return a.deliveryDays - b.deliveryDays;
        case 'newest':
        default:
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [services, filters]);

  return {
    filters,
    filteredServices,
    updateFilter,
    selectCategory,
    resetFilters,
  };
}
