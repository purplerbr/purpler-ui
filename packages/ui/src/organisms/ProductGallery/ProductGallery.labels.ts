import { safeSrcSetUrl } from '../../utils/url';

export interface ProductGalleryImage {
  /** Stable key of the photo in the app. */
  id: string;
  /** Pipeline widths of the same photo; 1280 is the one a plain link opens. */
  urls: { 320: string; 640: string; 1280: string };
  /** Defaults to the product name for the first photo and “name, foto n” for the others. */
  alt?: string;
  /** Intrinsic size when known; the showcase is square either way. */
  width?: number;
  height?: number;
}

export interface ProductGalleryLabels {
  gallery: (name: string) => string;
  carousel: string;
  slideRole: string;
  slide: (position: number, total: number) => string;
  photoAlt: (name: string, position: number) => string;
  thumbnail: (position: number, total: number) => string;
  viewAll: (total: number, hidden: number) => string;
  counter: (position: number, total: number) => string;
  status: (position: number, total: number) => string;
  unavailable: string;
  viewerTitle: (name: string) => string;
  viewerDescription: string;
  viewerCounter: (position: number, total: number) => string;
  viewerPhotoAlt: (name: string, position: number, total: number) => string;
  loadError: string;
  close: string;
  previous: string;
  next: string;
  zoomIn: string;
  zoomOut: string;
}

export const DEFAULT_PRODUCT_GALLERY_LABELS: ProductGalleryLabels = {
  gallery: (name) => `Fotos de ${name}`,
  carousel: 'carrossel',
  slideRole: 'foto',
  slide: (position, total) => `${position} de ${total}`,
  photoAlt: (name, position) => (position === 1 ? name : `${name}, foto ${position}`),
  thumbnail: (position, total) => `Ver foto ${position} de ${total}`,
  viewAll: (total, hidden) => `+${hidden}, ver todas as ${total} fotos`,
  counter: (position, total) => `${position} / ${total}`,
  status: (position, total) => `Foto ${position} de ${total}`,
  unavailable: 'Foto indisponível',
  viewerTitle: (name) => `Fotos de ${name}`,
  viewerDescription: 'Use as setas do teclado para trocar de foto e Esc para fechar.',
  viewerCounter: (position, total) => `${position} de ${total}`,
  viewerPhotoAlt: (name, position, total) => `${name}, foto ${position} de ${total}`,
  loadError: 'Não foi possível carregar esta foto.',
  close: 'Fechar galeria',
  previous: 'Foto anterior',
  next: 'Próxima foto',
  zoomIn: 'Ampliar foto',
  zoomOut: 'Reduzir foto',
};

export function srcSetOf({ urls }: ProductGalleryImage, widths: readonly (320 | 640 | 1280)[]) {
  const candidates = widths.flatMap((width) => {
    const url = safeSrcSetUrl(urls[width]);
    return url ? [`${url} ${width}w`] : [];
  });
  return candidates.length > 0 ? candidates.join(', ') : undefined;
}
