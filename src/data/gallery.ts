// Фото лежать у src/gallery/<категорія>/ як <назва>_360.webp і <назва>_720.webp.
// Їх створює scripts/prepare_gallery.py з папки gallery-originals/.
const FILES = import.meta.glob<string>('../gallery/*/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

const CATEGORIES = [
  { id: 'manicure', label: 'Manicure', alt: 'Manicure' },
  { id: 'pedicure', label: 'Pedicure', alt: 'Pedicure' },
  { id: 'gel', label: 'Żel i przedłużanie', alt: 'Stylizacja żelowa' },
]

export interface Work {
  category: string;
  small: string;
  large: string;
  alt: string;
}

export const WORKS: Work[] = CATEGORIES.flatMap(({ id, alt }) =>
  Object.keys(FILES)
    .filter((path) => path.startsWith(`../gallery/${id}/`) && path.endsWith('_720.webp'))
    .sort()
    .map((path, index) => ({
      category: id,
      small: FILES[path.replace('_720.webp', '_360.webp')] ?? FILES[path],
      large: FILES[path],
      alt: `${alt} w LA Studio Nails, praca ${index + 1}`,
    })),
)

// порожні категорії не показуємо
export const WORK_CATEGORIES = CATEGORIES.filter(({ id }) =>
  WORKS.some(({ category }) => category === id),
)
