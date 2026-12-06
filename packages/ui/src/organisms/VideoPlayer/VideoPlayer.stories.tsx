import type { Meta, StoryObj } from '@storybook/react-vite';
import { VideoPlayer } from './VideoPlayer';

// Public HLS test stream (720p, 480p, 360p…), so the stories need no video files in the repo.
const SAMPLE_SRC = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

const meta = {
  title: 'Organisms/VideoPlayer',
  component: VideoPlayer,
  tags: ['autodocs'],
  args: { src: SAMPLE_SRC, title: 'Aula 1: Pontos básicos do bordado' },
  argTypes: {
    src: { control: 'text', description: 'Playlist mestre HLS (`master.m3u8`)' },
    title: { control: 'text', description: 'Nome da aula; a seção se chama “Vídeo: {title}”' },
    startAt: { control: 'number', description: 'Ponto de retomada, em segundos' },
    captions: { control: 'object', description: '`{ src, label?, srcLang? }` com o arquivo .vtt' },
    overlay: { control: false, description: 'Desenhado sobre o vídeo, dentro da tela cheia' },
    onProgress: { control: false, description: '`{ positionSeconds, durationSeconds }`' },
    onEnded: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Player das aulas. Toca HLS com o hls.js, carregado sob demanda, e com o HLS nativo no Safari. Começa em 480p, com o menu de qualidade (Automático, 720p, 480p, 360p) quando o hls.js toca. Tem velocidade de 0,5x a 2x, legendas .vtt, tela cheia no contêiner (em janela cheia no iPhone) e os atalhos espaço/K, ←/→ (±10 s), ↑/↓ (volume), M, F e C, ignorados enquanto se digita. O `onProgress` chega a cada 60 s tocando, na pausa, quando a página some ou sai e quando a fonte muda. O `overlay` fica dentro da tela cheia (marca d’água).',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof VideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ResumeAt: Story = { args: { startAt: 120 } };

export const WithOverlay: Story = {
  args: {
    overlay: (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 text-small text-foreground opacity-40 select-none"
      >
        Ana Souza · a***@gmail.com
      </span>
    ),
  },
};

export const LoadError: Story = { args: { src: 'https://invalid.example/master.m3u8' } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="grid gap-8">
      <VideoPlayer {...args} />
      <VideoPlayer {...args} title="Com marca d’água" overlay={WithOverlay.args?.overlay} />
      <VideoPlayer {...args} title="Erro" src="https://invalid.example/master.m3u8" />
    </div>
  ),
};
