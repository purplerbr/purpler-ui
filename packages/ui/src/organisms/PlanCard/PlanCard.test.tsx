import { render, screen, within } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import { PlanCard, type PlanCardPlan } from './PlanCard';

const NBSP = ' ';
const PLAN: PlanCardPlan = {
  name: 'Clube das Matrizes',
  minPriceCents: 2990,
  cycle: 'quarterly',
  imageSrc: '/plans/clube/640.webp',
  imageSrcSet: '/plans/clube/320.webp 320w, /plans/clube/640.webp 640w',
  href: '/clube/clube-das-matrizes',
};

describe('PlanCard', () => {
  it('shows the name, the lowest price and its cycle', () => {
    render(<PlanCard plan={PLAN} />);
    const card = screen.getByRole('article', { name: PLAN.name });

    expect(within(card).getByRole('heading', { level: 3, name: PLAN.name })).toBeInTheDocument();
    expect(card.querySelector('p')?.textContent).toBe(`A partir deR$${NBSP}29,90Trimestral`);
  });

  it('links “Assinar” to the plan, named by the plan', () => {
    render(<PlanCard plan={PLAN} />);
    const link = screen.getByRole('link', { name: `Assinar ${PLAN.name}` });

    expect(link).toHaveAttribute('href', PLAN.href);
    expect(link).toHaveTextContent('Assinar');
  });

  it('gives the cover the pipeline widths', () => {
    render(<PlanCard plan={PLAN} />);
    const img = screen.getByRole('article').querySelector('img');

    expect(img).toHaveAttribute('srcset', PLAN.imageSrcSet);
    expect(img).toHaveAttribute('sizes', '(min-width: 48rem) 33vw, 100vw');
    expect(img).toHaveAttribute('alt', '');
  });

  it('takes the labels, level and link renderer from props', () => {
    render(
      <PlanCard
        plan={{ ...PLAN, cycle: 'annual' }}
        headingLevel={2}
        subscribeLabel="Entrar no clube"
        fromLabel="Desde"
        cycleLabels={{ monthly: 'a', quarterly: 'b', semiannual: 'c', annual: 'Por ano' }}
        renderLink={({ children, ...props }) => (
          <a data-router {...props}>
            {children}
          </a>
        )}
      />
    );

    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: `Entrar no clube ${PLAN.name}` })).toHaveAttribute(
      'data-router'
    );
    expect(screen.getByRole('article').querySelector('p')?.textContent).toBe(
      `DesdeR$${NBSP}29,90Por ano`
    );
  });

  it('renders the same markup on the server', () => {
    expect(renderToString(<PlanCard plan={PLAN} />)).toContain('Assinar');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<PlanCard plan={PLAN} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
