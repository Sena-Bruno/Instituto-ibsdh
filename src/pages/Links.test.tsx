import { HelmetProvider } from '@dr.pogodin/react-helmet';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { comboEbooks } from '../config/ebooks';
import { routes, site, whatsappLink, whatsappMessages } from '../config/site';
import Links from './Links';

/**
 * Testes da página de links da bio do Instagram.
 *
 * O que eles protegem é o destino de cada botão. Um botão com link
 * errado continua parecendo um botão: a pessoa toca, cai no lugar
 * errado ou em lugar nenhum, e ninguém avisa. É a falha que só aparece
 * para quem veio do Instagram, justamente quem a página existe para
 * receber.
 */

const desenhar = () =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <Links />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe('Links', () => {
  it('apresenta o Brunno com a frase da bio e o arroba do perfil', () => {
    desenhar();
    expect(screen.getByRole('heading', { name: 'Brunno Sena' })).toBeInTheDocument();
    expect(
      screen.getByText('A jornada é longa, mas a vontade de crescer é sempre maior.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: site.social.instagramHandle })).toHaveAttribute(
      'href',
      site.social.instagram,
    );
  });

  it('o guia gratuito leva para a seção do formulário, não para o material direto', () => {
    desenhar();
    expect(screen.getByRole('link', { name: /guia gratuito/i })).toHaveAttribute(
      'href',
      `${routes.home}#guia-gratuito`,
    );
  });

  it('o combo leva para o checkout cadastrado, com a origem marcada como Instagram', () => {
    desenhar();
    const botao = screen.getByRole('link', { name: /combo dos ebooks/i });
    expect(botao).toHaveAttribute(
      'href',
      comboEbooks.checkout.replace('sck=site-ibsdh', 'sck=instagram'),
    );
    expect(botao).toHaveTextContent(comboEbooks.preco);
  });

  it('formações, WhatsApp e sobre apontam para os destinos cadastrados', () => {
    desenhar();
    expect(screen.getByRole('link', { name: /conhecer as formações/i })).toHaveAttribute(
      'href',
      routes.formacoes,
    );
    expect(screen.getByRole('link', { name: /falar no whatsapp/i })).toHaveAttribute(
      'href',
      whatsappLink(whatsappMessages.instagram),
    );
    expect(
      screen.getByRole('link', { name: /conhecer o brunno e o instituto/i }),
    ).toHaveAttribute('href', routes.sobre);
  });
});
