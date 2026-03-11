// Nobel Prize API Documentation: https://www.nobelprize.org/about/developer-zone-2/

import { fetchData } from './fetcher.js';

const API_BASE_URL = 'https://api.nobelprize.org/2.1';

// https://api.nobelprize.org/2.1/nobelPrizes?offset=0&limit=10&sort=desc
// https://api.nobelprize.org/2.1/nobelPrizes?offset=0&limit=10&sort=desc[&nobelPrizeYear=2020][&nobelPrizeCategory=physics]

/**
 * Fetch Nobel Prizes with optional filters
 * @param {Object} filters - Filter options
 * @param {string} filters.year - Year to filter by (optional)
 * @param {string} filters.category - Category code to filter by (optional)
 * @param {number} filters.offset - Pagination offset (default: 0)
 * @param {number} filters.limit - Number of results per page (default: 10)
 * @param {Function} onSuccess - Callback for successful fetch
 * @param {Function} onError - Callback for fetch errors
 */
export function fetchNobelPrizes(filters = {}, onSuccess, onError) {
  let url = `${API_BASE_URL}/nobelPrizes`;
  const params = new URLSearchParams({
    offset: filters.offset || 0,
    limit: filters.limit || 10,
    sort: 'desc'
  });

  // Only add optional filters when not "all"
  if (filters.year !== 'all') {
    params.set('nobelPrizeYear', filters.year);
  }
  if (filters.category !== 'all') {
    params.set('nobelPrizeCategory', filters.category);
  }

  url += `?${params}`; //ADD the query string to the end of url
  fetchData(url, onSuccess, onError);
}