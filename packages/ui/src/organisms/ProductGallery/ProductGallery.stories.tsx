import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProductGallery } from './ProductGallery';
import type { ProductGalleryImage } from './ProductGallery.labels';

const SHADES = [100, 200, 300, 400] as const;

// Stand-in photos drawn from the palette; fictional, since this Storybook is public.
function stand(position: number, width: number, height: number) {
  const shade = SHADES[position % SHADES.length] ?? 100;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${palette.brand[shade].hex}"/><text x="50%" y="50%" font-size="${Math.round(height / 4)}" text-anchor="middle" dominant-baseline="central" fill="${palette.brand[900].hex}">${position}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function photos(count: number): ProductGalleryImage[] {
  return Array.from({ length: count }, (_, index) => {
    const position = index + 1;
    // Every third photo is a portrait: the showcase crops it, the viewer shows it whole.
    const [width, height] = position % 3 === 0 ? [960, 1280] : [1280, 1280];
    const src = stand(position, width, height);
    return { id: `foto-${position}`, urls: { 320: src, 640: src, 1280: src }, width, height };
  });
}

// Real JPEGs at 320, 640 and 1280 px, drawn once in the browser: the zoom and the srcset need
// rasters with an intrinsic size, which the SVG stand-ins above do not have.
function raster(position: number, size: number) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) return stand(position, size, size);
  const shade = SHADES[position % SHADES.length] ?? 100;
  context.fillStyle = palette.brand[shade].hex;
  context.fillRect(0, 0, size, size);
  context.fillStyle = palette.brand[900].hex;
  context.font = `${Math.round(size / 3)}px sans-serif`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(String(position), size / 2, size / 2);
  return canvas.toDataURL('image/jpeg', 0.8);
}

function rasterPhotos(count: number): ProductGalleryImage[] {
  return Array.from({ length: count }, (_, index) => {
    const position = index + 1;
    const urls = {
      320: raster(position, 320),
      640: raster(position, 640),
      1280: raster(position, 1280),
    };
    return { id: `raster-${position}`, urls, width: 1280, height: 1280 };
  });
}

const BROKEN = '/nao-existe/foto.webp';
const PLACEHOLDER = stand(0, 4, 4);

const meta = {
  title: 'Organisms/ProductGallery',
  component: ProductGallery,
  tags: ['autodocs'],
  args: {
    name: 'Matriz Ursinho com Balões',
    images: photos(7),
    sizes: '(min-width: 48rem) 536px, 100vw',
    placeholderSrc: PLACEHOLDER,
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'mosaic', 'dots', 'rail', 'grid'],
      description:
        '`mosaic`: fotos grandes; `dots`: pontos no lugar das miniaturas; `rail`: miniaturas à esquerda; `grid`: todas as fotos abrindo o visualizador',
    },
    name: { control: 'text', description: 'Nome do produto: nomeia a galeria e é o alt da capa' },
    images: {
      control: 'object',
      description:
        '`{ id, urls: { 320, 640, 1280 }, alt?, width?, height? }[]` na ordem de exibição; a primeira é a capa (LCP)',
    },
    sizes: {
      control: 'text',
      description: 'Atributo `sizes` da foto principal, igual ao do preload da capa',
    },
    placeholderSrc: { control: 'text', description: 'Imagem para 0 fotos e para foto quebrada' },
    labels: {
      control: 'object',
      description:
        'Textos em pt-BR; passe só os que quer trocar (ver `DEFAULT_PRODUCT_GALLERY_LABELS`)',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Galeria do produto: foto principal numa faixa com `scroll-snap`, contador, uma linha fixa de 5 miniaturas (4 mais o tile “+N” quando há mais de 5) e um visualizador em tela cheia sobre o Dialog do Radix, com foco preso e devolvido, setas, Home/End, Esc, swipe e zoom 2× só quando o arquivo tem resolução. Todas as fotos saem no HTML do servidor, sem `style=` (a CSP da loja); sem JavaScript, a faixa rola, as miniaturas ancoram e a foto abre como arquivo. A altura é a mesma com 2 ou 200 fotos. O contador e o aviso de posição só entram depois da hidratação.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OnePhoto: Story = { args: { images: photos(1) } };

export const TwoPhotos: Story = { args: { images: photos(2) } };

export const FivePhotos: Story = { args: { images: photos(5) } };

export const ManyPhotos: Story = { args: { images: photos(25) } };

export const Raster: Story = {
  args: { images: rasterPhotos(7) },
  parameters: {
    docs: {
      description: {
        story:
          'Fotos JPEG reais de 320, 640 e 1280 px com `width` e `height`: aqui o zoom 2× aparece no visualizador.',
      },
    },
  },
};

export const NoPhotos: Story = { args: { images: [] } };

export const BrokenImage: Story = {
  args: {
    images: photos(4).map((image, index) =>
      index === 1 ? { ...image, urls: { 320: BROKEN, 640: BROKEN, 1280: BROKEN } } : image
    ),
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="grid gap-8 md:grid-cols-2">
      {[0, 1, 2, 5, 6, 25].map((count) => (
        <div key={count} className="grid max-w-xs gap-2">
          <p className="text-small text-muted-foreground">{count} fotos</p>
          <ProductGallery {...args} images={photos(count)} />
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-8">
      {(['mosaic', 'dots', 'rail', 'grid'] as const).map((variant) => (
        <ProductGallery
          key={variant}
          {...args}
          variant={variant}
          name={`${args.name} ${variant}`}
        />
      ))}
    </div>
  ),
};
