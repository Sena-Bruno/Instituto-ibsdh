import { ArrowRight, BookOpen, Check, Download } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Secao, { Cabecalho, Revela } from '../components/Secao';
import Seo from '../components/Seo';
import { comboEbooks, ebookPorSlug, ebooks } from '../config/ebooks';
import { routes, tituloComMarca } from '../config/site';
import { ebookComoSchema, trilhaDeNavegacao } from '../lib/schema';
import NotFound from './NotFound';

/**
 * A página de um ebook. Um modelo só para os dois: o conteúdo vem de
 * `config/ebooks.ts`, que é a mesma fonte da seção de ebooks da Home.
 * Slug que não existe cai no 404 de verdade, como nos artigos.
 */
export default function Ebook() {
  const { slug } = useParams();
  const ebook = ebookPorSlug(slug);

  if (!ebook) return <NotFound />;

  const rota = `${routes.ebooks}/${ebook.slug}`;
  const outro = ebooks.find((item) => item.slug !== ebook.slug);

  return (
    <>
      <Seo
        rota={rota}
        titulo={tituloComMarca(`${ebook.titulo}, ebook`)}
        descricao={ebook.chamada}
        imagem={ebook.img}
        imagemAlt={`Capa do ebook ${ebook.titulo}, do Instituto Bruno Sena`}
        dados={[
          ebookComoSchema(ebook),
          trilhaDeNavegacao([
            { nome: 'Início', rota: routes.home },
            { nome: ebook.titulo, rota },
          ]),
        ]}
      />

      <main>
        <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
          <div
            aria-hidden="true"
            className="brilho -top-44 left-1/2 h-[520px] w-[820px] -translate-x-1/2"
            style={{ '--brilho': 'rgb(167 139 250 / 20%)' } as React.CSSProperties}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
              <div>
                <p className="sobretitulo mb-6 text-brand-purple">Ebook IBSDH</p>
                <h1 className="titulo-hero max-w-3xl">{ebook.titulo}</h1>
                <p className="mt-4 font-display text-xl font-bold text-brand-cream">
                  {ebook.subtitulo}
                </p>
                <p className="mt-6 max-w-2xl text-[17px] leading-relaxed md:text-lg">
                  {ebook.chamada}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <p className="font-display text-[34px] leading-none font-extrabold text-brand-purple">
                    {ebook.preco}
                  </p>
                  <a
                    href={ebook.checkout}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <Download size={17} aria-hidden="true" /> Quero este ebook
                  </a>
                </div>
                <p className="mt-4 flex items-center gap-2 text-[13.5px] text-brand-quiet">
                  <BookOpen size={15} aria-hidden="true" />
                  Edição expandida com 52 páginas. Compra e acesso pela Hotmart.
                </p>
              </div>
              <img
                src={ebook.img}
                alt={`Capa do ebook ${ebook.titulo}, do Instituto Bruno Sena`}
                width={800}
                height={1271}
                fetchPriority="high"
                className="mx-auto w-60 drop-shadow-2xl lg:w-full"
              />
            </div>
          </div>
        </section>

        <Secao id="sobre-o-ebook" cor="purple" elevada>
          <Cabecalho sobretitulo="Sobre o ebook" cor="purple" titulo="O que você vai ler" />
          <div className="mt-10 max-w-3xl space-y-5 text-[16px] leading-relaxed">
            {ebook.descricao.map((paragrafo) => (
              <p key={paragrafo.slice(0, 40)}>{paragrafo}</p>
            ))}
          </div>
        </Secao>

        <Secao id="conteudo" cor="purple">
          <Cabecalho sobretitulo="Conteúdo" cor="purple" titulo="O que você vai encontrar" />
          <ul className="mt-12 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {ebook.conteudo.map((item) => (
              <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                <Check
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-brand-purple"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao id="para-quem" cor="purple" elevada>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <Cabecalho sobretitulo="Para quem é" cor="purple" titulo="Feito para você que" />
              <ul className="mt-10 space-y-4">
                {ebook.paraQuem.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                    <Check
                      size={18}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-brand-purple"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Cabecalho sobretitulo="Ao comprar" cor="purple" titulo="O que você recebe" />
              <ul className="mt-10 space-y-4">
                {ebook.recebe.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
                    <Check
                      size={18}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-brand-purple"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href={ebook.checkout}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-10"
              >
                <Download size={17} aria-hidden="true" /> Comprar por {ebook.preco}
              </a>
            </div>
          </div>
        </Secao>

        <Secao id="combo" cor="purple">
          <Revela>
            <div className="cartao mx-auto max-w-4xl p-8 text-center md:p-12">
              <p className="sobretitulo mb-4 text-brand-purple">{comboEbooks.titulo}</p>
              <h2 className="titulo-secao">Leve os dois ebooks juntos</h2>
              <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed">
                Um ajuda você a reconhecer e mudar padrões antigos. O outro oferece ferramentas
                para acalmar a mente, focar no que importa e descansar melhor. Juntos, são 104
                páginas de conteúdo prático.
              </p>
              <p className="mt-7 font-display text-[34px] leading-none font-extrabold text-brand-purple">
                {comboEbooks.preco}
                <span className="ml-3 align-middle text-[15px] font-bold text-brand-cream">
                  e economize {comboEbooks.economia}
                </span>
              </p>
              <a
                href={comboEbooks.checkout}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8"
              >
                <Download size={17} aria-hidden="true" /> Quero o combo
              </a>
              {outro && (
                <p className="mt-7 text-[14px]">
                  <Link
                    to={`${routes.ebooks}/${outro.slug}`}
                    className="inline-flex items-center gap-1.5 font-bold text-brand-purple hover:underline"
                  >
                    Conhecer {outro.titulo}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </p>
              )}
            </div>
          </Revela>
          <p className="mx-auto mt-10 max-w-3xl text-center text-[13px] leading-relaxed text-brand-quiet">
            Material educativo e de desenvolvimento pessoal. Este ebook não substitui o
            acompanhamento de um médico, psicólogo ou psiquiatra, quando isso for necessário.
          </p>
        </Secao>
      </main>
    </>
  );
}
