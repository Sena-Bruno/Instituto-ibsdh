import * as m from 'motion/react-m';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { routes } from '../config/site';
import { pageTransition } from '../lib/motion';
import AvisoDeCookies from './AvisoDeCookies';
import BarraAviso from './BarraAviso';
import FixedWhatsApp from './FixedWhatsApp';
import Medicao from './Medicao';
import ScrollToTop from './ScrollToTop';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

/**
 * Moldura comum a todas as páginas: cabeçalho, rodapé, botão do WhatsApp
 * e retorno ao topo na troca de rota.
 */
export default function Layout() {
  const { pathname } = useLocation();

  /*
    A página de links da bio do Instagram é uma tela de escolha, não uma
    página do site: quem chega por ela está no celular, com o polegar
    pronto para tocar num botão. Cabeçalho, barra de aviso, rodapé e
    WhatsApp flutuante só empurrariam os botões para baixo da dobra.
    Medição e aviso de cookies ficam, porque a visita continua sendo
    uma visita ao site.
  */
  /* A barra final entra na conta: o servidor pode entregar a página como
     `/links/`, e a pré-renderização a gerou como `/links`. Sem normalizar,
     o cliente desenharia a moldura que o HTML não tem e a hidratação
     descartaria o documento inteiro. */
  const semMoldura = pathname.replace(/\/$/, '') === routes.links;

  /*
    A transição de página é um efeito de TROCA de rota, e só faz sentido a
    partir da segunda. Na primeira ela cobrava caro: `initial="hidden"`
    gravava `opacity:0` no envelope que contém a página inteira, e como
    esse HTML agora é pré-renderizado, um robô que aplica CSS sem executar
    JavaScript recebia o site inteiro invisível — 5% do texto da home
    legível, medido em navegador sem cabeça.

    Com `initial={false}` na primeira renderização, o bloco nasce visível
    no HTML e no primeiro passe do cliente (que precisam ser iguais, senão
    a hidratação descarta o documento). O ref vira `true` depois da
    montagem, então toda navegação seguinte anima normalmente.
  */
  const jaMontou = useRef(false);
  useEffect(() => {
    jaMontou.current = true;
  }, []);

  return (
    <div className="min-h-screen bg-brand-dark text-brand-platinum font-sans">
      <ScrollToTop />
      <Medicao />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-brand-accent focus:text-brand-dark focus:rounded-lg focus:font-bold"
      >
        Pular para o conteúdo
      </a>
      {semMoldura ? null : (
        <>
          <BarraAviso />
          <SiteHeader />
        </>
      )}
      {/*
        A `key` no pathname refaz o bloco a cada rota, então a página nova
        entra com uma subida curta em vez de trocar num corte seco.
        Bem contido de propósito: navegar é frequente, e animação longa
        aqui vira imposto cobrado em toda troca de página.

        É <div>, e não <main>: cada página traz o próprio <main>, e dois
        aninhados são HTML inválido — a especificação admite um único
        `main` visível por documento. Enquanto tudo era montado no
        navegador, isso passava despercebido; agora o `main` duplicado
        está no HTML que o rastreador lê, e é ele que decide qual bloco é
        o conteúdo principal da página.
      */}
      <m.div
        id="conteudo"
        key={pathname}
        variants={pageTransition}
        initial={jaMontou.current ? 'hidden' : false}
        animate="visible"
      >
        <Outlet />
      </m.div>
      {semMoldura ? null : (
        <>
          <SiteFooter />
          <FixedWhatsApp />
        </>
      )}
      {/* O aviso de cookies mora no fim, e é o que decide se a medição
          existe nesta visita. Não desenha nada no HTML pré-renderizado. */}
      <AvisoDeCookies />
    </div>
  );
}
