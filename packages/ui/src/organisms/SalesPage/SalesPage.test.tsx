import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { SalesChecklist, SalesCtaBand, SalesHero } from './SalesPage';

const button = <button type="button">Comprar</button>;

describe('SalesPage blocks', () => {
  it('names the page with the hero and lists what comes with the product', async () => {
    const { container } = render(
      <main>
        <SalesHero
          eyebrow="Arquivo"
          title="Coleção Jardim"
          lead="Vinte gráficos."
          meta="4,8"
          action={button}
          media={<img src="/foto.webp" alt="Capa" />}
        />
        <SalesChecklist items={[{ title: 'Arquivos', text: 'Em Minha conta' }]} />
        <SalesCtaBand title="Gostou? Garanta o seu" price="R$ 39,90" action={button} />
      </main>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Coleção Jardim' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'O que você recebe' })).toHaveTextContent(
      'ArquivosEm Minha conta'
    );
    expect(screen.getByText('R$ 39,90')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('whitens the focus outline only around the buttons on the primary color', () => {
    render(
      <>
        <SalesHero
          title="Bolsa"
          meta={<a href="#reviews">Avaliações</a>}
          action={<button type="button">Assinar</button>}
          media={<button type="button">Ampliar</button>}
        />
        <SalesCtaBand tone="primary" title="Bolsa" action={<a href="#buy">Comprar</a>} />
        <SalesCtaBand title="Bolsa" action={<a href="#soft">Ver</a>} />
      </>
    );
    const whitened = (name: string) =>
      screen.getByText(name).closest('[class*="outline-primary-foreground"]');

    expect(whitened('Assinar')).not.toBeNull();
    expect(whitened('Comprar')).not.toBeNull();
    expect(whitened('Avaliações')).toBeNull();
    expect(whitened('Ampliar')).toBeNull();
    expect(whitened('Ver')).toBeNull();
  });

  it('numbers the steps of how it works', async () => {
    const { container } = render(
      <SalesChecklist numbered title="Como funciona" items={[{ title: 'Escolha o período' }]} />
    );

    expect(container.querySelector('ol')).toHaveTextContent('1Escolha o período');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('leaves out the empty parts', () => {
    const { container } = render(
      <>
        <SalesHero title="Bolsa" action={button} media={null} />
        <SalesChecklist items={[]} />
        <SalesCtaBand tone="primary" title="Bolsa" action={button} />
      </>
    );

    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(container.querySelectorAll('p')).toHaveLength(0);
  });
});
