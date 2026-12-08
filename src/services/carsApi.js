const CARS_URL =
  'https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/all-vehicles-model/records';

/** Fetches vehicle models from the OpenDataSoft public dataset. */
export async function fetchCars(limit = 20, { signal } = {}) {
  const response = await fetch(`${CARS_URL}?limit=${limit}`, { signal });
  if (!response.ok) {
    throw new Error(`HTTP status ${response.status}`);
  }
  const data = await response.json();
  return data.results || [];
}
