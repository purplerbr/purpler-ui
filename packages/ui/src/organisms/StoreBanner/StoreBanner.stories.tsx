import { palette } from '@purplerbr/tokens';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { StoreBanner, type StoreBannerItem } from './StoreBanner';
import { STORE_BANNER_VARIANTS } from './StoreBanner.variants';

// Stand-in banners drawn from the palette, so the stories need no image files and no real store.
function art(from: string, to: string, width: number, height: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(width)} ${String(height)}"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function banner(from: string, to: string, alt: string, href?: string): StoreBannerItem {
  return {
    desktopSrc: art(from, to, 3, 1),
    mobileSrc: art(from, to, 4, 3),
    alt,
    ...(href ? { href } : {}),
  };
}

const BANNERS: readonly StoreBannerItem[] = [
  banner(
    palette.brand[200].hex,
    palette.brand[600].hex,
    'Coleção de Natal: matrizes de guirlandas e estrelas bordadas',
    '#natal'
  ),
  banner(
    palette.accent[100].hex,
    palette.accent[500].hex,
    'Florais delicados para toalhas e panos de prato',
    '#florais'
  ),
  banner(
    palette.success[100].hex,
    palette.success[600].hex,
    'Matrizes infantis com bichinhos e nomes',
    '#infantil'
  ),
  banner(palette.info[100].hex, palette.info[600].hex, 'Monogramas clássicos para enxoval'),
];

const meta = {
  title: 'Organisms/StoreBanner',
  component: StoreBanner,
  tags: ['autodocs'],
  args: { variant: 'single', banners: BANNERS },
  argTypes: {
    variant: {
      control: 'select',
      options: STORE_BANNER_VARIANTS,
      description: 'Estilo escolhido pelo lojista',
    },
    banners: {
      control: 'object',
      description:
        '`{ desktopSrc, mobileSrc, desktopSrcSet?, mobileSrcSet?, alt, href? }`; desktop em 3:1 e celular em 4:3',
    },
    label: { control: 'text', description: 'Nome acessível da seção' },
    slideLabel: { control: false, description: 'Nome de cada slide, como “Banner 2 de 3”' },
    renderLink: { control: false, description: 'Renderiza os links (ex.: `Link`)' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Banners da página inicial da loja, com três estilos: `single` (o primeiro banner na largura toda), `carousel` (todos, com rolagem por scroll-snap em CSS; as setas e os pontos precisam de JavaScript e somem sem ele) e `grid` (um grande e dois menores). Cada banner é um `<picture>` com a imagem do celular (4:3) e a do desktop (3:1), com `srcset` quando houver as larguras 320, 640 e 1280. O primeiro banner carrega com prioridade, porque costuma ser o LCP da home; os outros carregam sob demanda.',
      },
    },
  },
} satisfies Meta<typeof StoreBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Carousel: Story = { args: { variant: 'carousel' } };

export const Grid: Story = { args: { variant: 'grid' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-8">
      {STORE_BANNER_VARIANTS.map((variant) => (
        <StoreBanner key={variant} {...args} variant={variant} label={`Banners (${variant})`} />
      ))}
    </div>
  ),
};
