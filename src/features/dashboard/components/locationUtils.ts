import { type CelebrationFunction } from '../../celebration/types';

export interface ParsedMapsLinkDetails {
  venueName?: string;
  areaOrLocality?: string;
  city?: string;
}

/**
 * Best-effort parser for Google Maps URLs.
 * Returns empty fields for short links (e.g., maps.app.goo.gl) or opaque URLs
 * without throwing, so the caller always preserves the original link.
 */
export function extractDetailsFromMapsUrl(rawUrl: string): ParsedMapsLinkDetails {
  const trimmed = rawUrl.trim();
  if (!trimmed) return {};

  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);

    const queryCandidate =
      url.searchParams.get('q') ||
      url.searchParams.get('query') ||
      url.searchParams.get('destination') ||
      '';

    let placeSegment = '';
    const placeIdx = url.pathname.indexOf('/place/');
    if (placeIdx !== -1) {
      placeSegment = url.pathname.slice(placeIdx + '/place/'.length).split('/')[0] ?? '';
    }

    const rawText = decodeURIComponent((queryCandidate || placeSegment).replace(/\+/g, ' ')).trim();
    if (!rawText || /^@?-?\d+\.\d+,\s*-?\d+\.\d+$/.test(rawText)) {
      return {};
    }

    const parts = rawText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (parts.length === 0) return {};

    return {
      venueName: parts[0],
      areaOrLocality: parts.length > 2 ? parts[1] : undefined,
      city: parts.length > 1 ? parts[parts.length - 1] : undefined,
    };
  } catch {
    return {};
  }
}

export function formatFullVenueAddress(fn: CelebrationFunction): string {
  const rawParts = [
    fn.houseOrPlot,
    fn.floorNumber,
    fn.buildingOrComplex,
    fn.streetOrRoad,
    fn.areaOrLocality,
    fn.landmark,
    fn.city,
    fn.district,
    fn.state,
    fn.pinCode,
    fn.country,
  ];

  const uniqueParts: string[] = [];
  for (const raw of rawParts) {
    const cleaned = (raw ?? '').trim();
    if (!cleaned) continue;
    const normalized = cleaned.toLowerCase();
    const alreadyIncluded = uniqueParts.some(
      (existing) =>
        existing.toLowerCase() === normalized ||
        existing.toLowerCase().endsWith(`, ${normalized}`)
    );
    if (!alreadyIncluded) {
      uniqueParts.push(cleaned);
    }
  }

  return uniqueParts.join(', ');
}

/**
 * Builds a guest-facing Google Maps URL: uses the preserved Maps link if present,
 * otherwise constructs a standard Google Maps search URL from the address fields.
 */
export function buildGuestGoogleMapsUrl(fn: CelebrationFunction): string {
  const savedLink = (fn.googleMapsUrl ?? '').trim();
  if (savedLink) {
    return /^https?:\/\//i.test(savedLink) ? savedLink : `https://${savedLink}`;
  }

  const query = [
    fn.venueName,
    fn.houseOrPlot,
    fn.buildingOrComplex,
    fn.streetOrRoad,
    fn.areaOrLocality,
    fn.landmark,
    fn.city,
    fn.district,
    fn.state,
    fn.pinCode,
    fn.country,
  ]
    .map((part) => (part ?? '').trim())
    .filter(Boolean)
    .join(', ');

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/**
 * Future integration hook for Google Places Autocomplete.
 * Replace this implementation later without changing VenueLocationSection or EditFunctionModal.
 */
export async function searchPlacesAutocomplete(
  _query: string
): Promise<Array<{ id: string; label: string; patch: Partial<CelebrationFunction> }>> {
  return [];
}