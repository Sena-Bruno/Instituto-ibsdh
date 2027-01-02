import {
  ArrowRight,
  BookOpen,
  Gift,
  GraduationCap,
  MessageCircle,
  UserRound,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { comboEbooks } from '../config/ebooks';
import { routes, site, whatsappLink, whatsappMessages } from '../config/site';

/**
 * A página de links da bio do Instagram.
 *
 * Quem chega aqui tocou num link só, no celular, e ainda não conhece o
 * instituto. A página não tenta contar tudo: ela oferece poucos caminhos,
 * na ordem em que uma pessoa nova costuma querer andar. Primeiro o guia
 * gratuito, que pede só o contato. Depois os ebooks, que custam pouco.
 * Depois as formações, que são a decisão grande. WhatsApp e a página
 * sobre o Brunno fecham para quem quer falar com gente ou saber quem
 * está por trás antes de qualquer clique de compra.
 *
 * O guia aponta para a seção da Home onde fica o formulário, e não para
 * o material direto. O material é entregue em troca do contato; linkar
 * ele aqui pularia justamente a troca que faz o guia existir.
 */

const botoes = [
  {
    icone: Gift,
    titulo: 'Guia gratuito',
    descricao: '7 perguntas antes de escolher uma formação',
    href: `${routes.home}#guia-gratuito`,
    externo: false,
    destaque: true,
  },
  {
    icone: BookOpen,
    titulo: `Combo dos ebooks por ${comboEbooks.preco}`,
    descricao: 'O Despertar da Mente e Hipnose no Dia a Dia',
    /*
      O checkout é o mesmo da Home, com a origem trocada para Instagram.
      É o `sck` que o Brunno lê no relatório da Hotmart para saber de
      onde a venda veio; sem trocar, venda da bio e venda do site
      chegariam misturadas.
    */
    href: comboEbooks.checkout.replace('sck=site-ibsdh', 'sck=instagram'),
    externo: true,
    destaque: false,
  },
  {
    icone: GraduationCap,
    titulo: 'Conhecer as formações',
    descricao: 'PNL, hipnoterapia e coaching, com prática no SENA',
    href: routes.formacoes,
    externo: false,
    destaque: false,
  },
  {
    icone: MessageCircle,
    titulo: 'Falar no WhatsApp',
    descricao: 'Para tirar dúvida antes de decidir',
    href: whatsappLink(whatsappMessages.instagram),
    externo: true,
    destaque: false,
  },
  {
    icone: UserRound,
    titulo: 'Conhecer o Brunno e o instituto',
    descricao: 'Quem está por trás do IBSDH',
    href: routes.sobre,
    externo: false,
    destaque: false,
  },
];

export default function Links() {
  return (
    <>
      <Seo
        rota={routes.links}
        titulo={`Links | ${site.name}`}
        descricao={`Os caminhos do ${site.name} para quem chega pelo Instagram: guia gratuito, ebooks, formações e contato.`}
        indexar={false}
      />

      <main className="px-5 py-12">
        <div className="mx-auto flex w-full max-w-md flex-col items-center">
          <img
            src="/brunosena-600.webp"
            alt="Brunno Sena"
            width={112}
            height={112}
            className="h-28 w-28 rounded-full border-2 border-brand-accent/60 object-cover"
          />

          <h1 className="mt-5 text-center font-display text-[28px] leading-tight font-bold text-brand-cream">
            Brunno Sena
          </h1>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 text-[14px] font-semibold text-brand-accent"
          >
            {site.social.instagramHandle}
          </a>

          <p className="mt-4 text-center text-[15px] leading-relaxed">
            A jornada é longa, mas a vontade de crescer é sempre maior.
          </p>
          <p className="mt-1 text-center text-[13.5px] text-brand-quiet">
            Fundador do IBSDH. PNL, hipnoterapia e coaching.
          </p>

          <nav aria-label="Links do instituto" className="mt-8 flex w-full flex-col gap-3.5">
            {botoes.map((botao) => {
              const Icone = botao.icone;
              const conteudo = (
                <>
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                      botao.destaque
                        ? 'bg-brand-accent text-brand-dark'
                        : 'bg-brand-accent/10 text-brand-accent'
                    }`}
                  >
                    <Icone size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[16px] font-bold text-brand-cream">
                      {botao.titulo}
                    </span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug">
                      {botao.descricao}
                    </span>
                  </span>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="ml-auto shrink-0 text-brand-quiet"
                  />
                </>
              );
              const classe = `flex items-center gap-4 p-5 transition-colors hover:border-brand-accent/50 ${
                botao.destaque ? 'cartao-vidro' : 'cartao'
              }`;

              return botao.externo ? (
                <a
                  key={botao.titulo}
                  href={botao.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classe}
                >
                  {conteudo}
                </a>
              ) : (
                <Link key={botao.titulo} to={botao.href} className={classe}>
                  {conteudo}
                </Link>
              );
            })}
          </nav>

          <p className="mt-10 text-center text-[12.5px] leading-relaxed text-brand-quiet">
            {site.legalName}
          </p>
        </div>
      </main>
    </>
  );
}
