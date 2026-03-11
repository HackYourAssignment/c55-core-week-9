// Nobel Prize API Documentation: https://www.nobelprize.org/about/developer-zone-2/

import { fetchData } from './fetcher.js';

const API_BASE_URL = 'https://api.nobelprize.org/2.1';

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
  let url = 'https://api.nobelprize.org/2.1/nobelPrizes?offset=10&limit=20&sort=desc'; // TODO Construct the full URL with query parameters;
  if (filters.year && filters.year !== 'all') {
    url += `&nobelPrizeYear=${filters.year}`;
  }
  if (filters.category && filters.category !== 'all'){
    url += `&nobelPrizeCategory=${filters.category}`;
  }

  fetchData(url, onSuccess, onError);
}
