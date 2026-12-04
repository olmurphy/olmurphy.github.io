import type { LifeContent, LifePhoto } from "@data/en/life";

export const GALLERY_PREVIEW_LIMIT = {
  normal: 9,
  dense: 18,
} as const;

export const GALLERY_PAGE_SIZE = 48;

export interface YearBucket {
  year: number;
  photos: LifePhoto[];
  cities: string[];
}

export function getYearOf(photo: Pick<LifePhoto, "date">): number {
  return Number(photo.date.slice(0, 4));
}

export function getMonthOf(photo: Pick<LifePhoto, "date">): number {
  return photo.date.length >= 7 ? Number(photo.date.slice(5, 7)) : 0;
}

export function uniqueValues<T>(items: readonly T[]): T[] {
  const seen = new Set<T>();
  const out: T[] = [];
  for (const item of items) {
    if (!seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Filters photos by category and city while strictly preserving
 * the manual insertion order defined in the source data array.
 */
export function filterPhotos(
  photos: readonly LifePhoto[],
  category: string,
  city: string,
): LifePhoto[] {
  return photos.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (city === "all" || p.city === city),
  );
}

/**
 * Single O(N) pass grouping photos by year in order of first appearance.
 */
export function buildYearIndex(photos: readonly LifePhoto[]): YearBucket[] {
  const bucketMap = new Map<
    number,
    { photos: LifePhoto[]; citySet: Set<string> }
  >();
  const orderedYears: number[] = [];

  for (const photo of photos) {
    const year = getYearOf(photo);
    let entry = bucketMap.get(year);
    if (!entry) {
      entry = { photos: [], citySet: new Set<string>() };
      bucketMap.set(year, entry);
      orderedYears.push(year);
    }
    entry.photos.push(photo);
    entry.citySet.add(photo.city);
  }

  return orderedYears.map((year) => {
    const entry = bucketMap.get(year)!;
    return {
      year,
      photos: entry.photos,
      cities: Array.from(entry.citySet),
    };
  });
}

export function formatPhotoDate(
  photo: Pick<LifePhoto, "date">,
  content: Pick<LifeContent, "locale" | "months">,
): string {
  const y = getYearOf(photo);
  const m = getMonthOf(photo);
  const d = photo.date.length === 10 ? Number(photo.date.slice(8, 10)) : 0;

  if (content.locale === "zh") {
    let s = `${y}年`;
    if (m > 0) s += `${m}月`;
    if (d > 0) s += `${d}日`;
    return s;
  }

  const monthName = m > 0 ? (content.months[m] ?? "") : "";
  if (monthName && d > 0) return `${monthName} ${d}, ${y}`;
  if (monthName) return `${monthName} ${y}`;
  return String(y);
}

export function formatYearSummary(
  photoCount: number,
  cityCount: number,
  content: Pick<
    LifeContent,
    "locale" | "photoSingular" | "photoPlural" | "citySingular" | "cityPlural"
  >,
): string {
  if (content.locale === "zh") {
    return `${photoCount} 张照片，${cityCount} 座城市`;
  }
  const pLabel = photoCount === 1 ? content.photoSingular : content.photoPlural;
  const cLabel = cityCount === 1 ? content.citySingular : content.cityPlural;
  return `${photoCount} ${pLabel}, ${cityCount} ${cLabel}`;
}

export function formatStatusSummary(
  scopeLabel: string,
  count: number,
  content: Pick<LifeContent, "locale" | "photoSingular" | "photoPlural">,
): string {
  if (content.locale === "zh") {
    return `${scopeLabel}，共 ${count} 张`;
  }
  const pLabel = count === 1 ? content.photoSingular : content.photoPlural;
  return `${scopeLabel} · ${count} ${pLabel}`;
}

export function formatViewAllInYear(
  year: number,
  total: number,
  content: Pick<LifeContent, "locale">,
): string {
  if (content.locale === "zh") {
    return `查看 ${year} 年全部 ${total} 张`;
  }
  return `View all ${total} photos from ${year}`;
}

export function formatShowMore(
  count: number,
  content: Pick<LifeContent, "locale">,
): string {
  if (content.locale === "zh") {
    return `再显示 ${count} 张`;
  }
  return `Show ${count} more`;
}

export function formatAlbumSummary(
  photoCount: number,
  cities: readonly string[],
  content: Pick<
    LifeContent,
    "locale" | "photoSingular" | "photoPlural" | "citySeparator"
  >,
): string {
  const previewCities = cities.slice(0, 4).join(content.citySeparator);
  if (content.locale === "zh") {
    return `${photoCount} 张：${previewCities}`;
  }
  const pLabel = photoCount === 1 ? content.photoSingular : content.photoPlural;
  return `${photoCount} ${pLabel}: ${previewCities}`;
}
