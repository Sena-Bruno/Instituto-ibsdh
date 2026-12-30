import { Link } from 'react-router-dom';
import AvaliacoesDoCurso from '../components/AvaliacoesDoCurso';
import Faq from '../components/Faq';
import Secao, { Cabecalho } from '../components/Secao';
import Seo from '../components/Seo';
import { combos, courses } from '../config/courses';
import { routes, whatsappLink } from '../config/site';
import { cursoComoSchema, perguntasFrequentes, trilhaDeNavegacao } from '../lib/schema';
import { cn } from '../lib/utils';

/**
 * A escada de valor: os quatro caminhos de compra.
 *
 * Dois deles — os combos de dois cursos — não têm produto próprio na
 * plataforma de pagamento. A página anunciava o preço do pacote e mandava
 * para o checkout de um curso avulso, por outro valor. Enquanto os links
 * não existem, o botão desses dois leva à coordenação no WhatsApp; o aviso
 * completo está em src/config/courses.ts.
 */

interface Nivel {
  numero: string;
  titulo: string;
  composicao: string;
  preco: string;
  precoDe?: string;
  parcela?: string;
  economia?: string;
  inclui: string[];
  paraQuem: string;
  resultado: string;
  acao: string;
  checkout?: string;
  destaque?: boolean;
}

const niveis: Nivel[] = [
  {
    numero: '01',
    titulo: 'Practitioner',
    composicao: 'A base',
    preco: courses.pnlPractitioner.price,
    parcela: courses.pnlPractitioner.installment,
    inclui: [
      '44 aulas de fundamentos de PNL',
      'SENA básico, 5 perfis',
      'Certificado, nota 7/10',
    ],
    paraQuem: 'Nunca estudou PNL, ou tem conhecimento fragmentado.',
    resultado: 'Competência em reprogramação mental. Sessões de R$ 100 a R$ 250.',
    acao: 'Começar aqui',
    checkout: courses.pnlPractitioner.checkout,
  },
  {
    numero: '02',
    titulo: combos.terapiaBreve.title,
    composicao: combos.terapiaBreve.composicao,
    preco: combos.terapiaBreve.price,
    precoDe: combos.terapiaBreve.priceFrom,
    parcela: combos.terapiaBreve.installment,
    economia: combos.terapiaBreve.economia,
    inclui: [
      'Tudo do Practitioner',
      'Hipnoterapia Clínica completa',
      'SENA e SENA Hipno',
      'Dois certificados',
    ],
    paraQuem:
      'Quer atender rápido, com resultado imediato, sem precisar de modelagem estratégica.',
    resultado: 'Terapia breve eficaz. Sessões de R$ 150 a R$ 350.',
    acao: 'Quero resultado rápido',
    checkout: combos.terapiaBreve.checkout,
  },
  {
    numero: '03',
    titulo: combos.pnlCompleto.title,
    composicao: combos.pnlCompleto.composicao,
    preco: combos.pnlCompleto.price,
    precoDe: combos.pnlCompleto.priceFrom,
    parcela: combos.pnlCompleto.installment,
    economia: combos.pnlCompleto.economia,
    inclui: [
      'Tudo do Practitioner',
      'Master PNL completo',
      'SENA básico e SENA Avançado',
      'Dois certificados, notas 7/10 e 8/10',
    ],
    paraQuem: 'Quer excelência em PNL, do técnico ao estrategista. Não quer hipnose agora.',
    resultado: 'Referência em PNL. Sessões de R$ 300 a R$ 600.',
    acao: 'Quero dominar PNL',
    checkout: combos.pnlCompleto.checkout,
  },
  {
    numero: '04',
    titulo: 'Trilogia Premium',
    composicao: 'Practitioner + Hipnoterapia + Master PNL',
    preco: courses.trilogia.price,
    precoDe: courses.trilogia.priceFrom,
    parcela: courses.trilogia.installment,
    economia: 'R$ 338,00',
    inclui: [
      'As três formações completas',
      'SENA básico, Avançado e Hipno',
      'Três certificados',
      'Acesso vitalício a tudo',
    ],
    paraQuem: 'Quer a carreira inteira construída, sem escolher entre PNL e hipnose.',
    resultado: 'Referência de mercado, com as três credenciais.',
    acao: 'Quero dominar tudo',
    checkout: courses.trilogia.checkout,
    destaque: true,
  },
];

const perguntas = [
  {
    q: 'Posso começar pelo Master ou pela Hipnoterapia sem o Practitioner?',
    a: 'A avaliação de entrada no SENA é obrigatória. Se sua base de PNL for sólida, pode. Se não for, o Practitioner sistematiza o que está fragmentado.',
  },
  {
    q: 'Se eu comprar o Practitioner agora, posso fazer upgrade depois?',
    a: 'Sim. Você paga apenas a diferença do pacote, descontando o que já pagou. Exemplo: comprou o Practitioner por R$ 297 e quer o combo PNL Completo de R$ 1.097 — paga R$ 800.',
  },
  {
    q: 'O combo PNL Completo não inclui hipnose. Perco algo?',
    a: 'Não, é escolha estratégica. O Master dá uma profundidade em PNL que a Hipnoterapia não dá. Você pode somar a Hipnoterapia depois, por upgrade.',
  },
  {
    q: 'A Trilogia vale a pena, comparada aos combos separados?',
    a: 'Se você quer os três, sim: são R$ 338 de economia. Se quer só PNL, o combo PNL Completo é melhor. Se quer só terapia breve, o combo Terapia Breve é melhor.',
  },
];

export default function Jornada() {
  return (
    <>
      <Seo
        rota={routes.jornada}
        titulo="Jornada do Herói — pacotes de formação | Instituto Bruno Sena"
        descricao="Os quatro caminhos de formação do Instituto Bruno Sena, do Practitioner à Trilogia completa. Compare preço, carga horária e certificados."
        imagem="/og-jornada.jpg"
        imagemAlt="Arte da Jornada do Herói, a trilogia de formações do Instituto Bruno Sena"
        dados={[
          cursoComoSchema(courses.trilogia),
          trilhaDeNavegacao([
            { nome: 'Início', rota: routes.home },
            { nome: 'Formações', rota: routes.formacoes },
            { nome: 'Jornada do Herói', rota: routes.jornada },
          ]),
          perguntasFrequentes(perguntas),
        ]}
      />

      <main>
        <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
          <div
            aria-hidden="true"
            className="brilho -top-44 left-1/2 h-[540px] w-[880px] -translate-x-1/2"
            style={{ '--brilho': 'rgb(229 195 101 / 24%)' } as React.CSSProperties}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
              <div>
                <p className="sobretitulo mb-6 text-brand-accent">Escada de valor IBSDH</p>
                <h1 className="titulo-hero max-w-3xl">
                  Escolha o seu <span className="texto-gradiente">nível de domínio.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-[17px] leading-relaxed md:text-lg">
                  Da base à maestria. Cada degrau constrói o próximo, e o SENA está em todos.
                  Certificação por competência e acesso vitalício em qualquer caminho.
                </p>
              </div>
              <img
                src={courses.trilogia.capa}
                alt="Arte da Jornada do Herói, a trilogia de formações do Instituto Bruno Sena"
                width={760}
                height={1013}
                fetchPriority="high"
                className="mx-auto w-56 rounded-[18px] border border-white/10 shadow-2xl lg:w-full"
              />
            </div>
          </div>
        </section>

        <Secao id="niveis" cor="accent" elevada>
          <Cabecalho sobretitulo="Níveis" titulo="Os quatro caminhos">
            A diferença entre eles não é quanto conteúdo você recebe, e sim que tipo de
            profissional você sai sendo.
          </Cabecalho>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {niveis.map((nivel) => (
              <article
                key={nivel.numero}
                className={cn(
                  'flex flex-col p-7',
                  nivel.destaque ? 'faixa-accent' : 'cartao hover:border-white/20',
                )}
              >
                <div className="mb-5 flex items-baseline justify-between gap-4">
                  <span className="font-display text-[15px] font-extrabold text-white/25">
                    {nivel.numero}
                  </span>
                  <span className="text-[11.5px] font-bold tracking-[0.1em] text-brand-quiet uppercase">
                    {nivel.composicao}
                  </span>
                </div>

                <h3 className="font-display text-[26px] font-bold text-brand-cream">
                  {nivel.titulo}
                </h3>

                {/* A PARCELA É O NÚMERO GRANDE, não o preço à vista.
                    Estava invertido: o total aparecia em 32px e o 12x numa
                    linha de apoio. Quem decide entre pacotes compara a
                    parcela, porque é ela que cabe ou não no mês; o total é
                    a informação que confirma a compra, não a que a começa.
                    O à vista continua logo abaixo, sem esconder nada. */}
                <div className="mt-5 border-y border-white/10 py-5">
                  {nivel.precoDe && (
                    <p className="text-[13.5px] text-brand-quiet line-through">
                      De {nivel.precoDe}
                    </p>
                  )}
                  {nivel.parcela ? (
                    <>
                      <p className="mt-1 font-display text-[34px] leading-none font-extrabold text-brand-cream">
                        12x {nivel.parcela}
                      </p>
                      <p className="mt-2 text-[13.5px]">ou {nivel.preco} à vista</p>
                    </>
                  ) : (
                    <p className="mt-1 font-display text-[34px] leading-none font-extrabold text-brand-cream">
                      {nivel.preco}
                    </p>
                  )}
                  {nivel.economia && (
                    <p className="mt-2 text-[13.5px] text-brand-accent">
                      Economia de {nivel.economia}
                    </p>
                  )}
                </div>

                <p className="sobretitulo mt-6 mb-3 text-brand-accent">Inclui</p>
                <ul className="mb-5">
                  {nivel.inclui.map((item) => (
                    <li key={item} className="border-b border-white/8 py-2.5 text-[13.5px]">
                      {item}
                    </li>
                  ))}
                </ul>

                <dl className="mb-6 space-y-3 text-[13.5px] leading-relaxed">
                  <div>
                    <dt className="sobretitulo mb-1.5 text-brand-quiet">Para quem</dt>
                    <dd>{nivel.paraQuem}</dd>
                  </div>
                  <div>
                    <dt className="sobretitulo mb-1.5 text-brand-quiet">Resultado</dt>
                    <dd>{nivel.resultado}</dd>
                  </div>
                </dl>

                <div className="mt-auto">
                  {nivel.checkout ? (
                    <a
                      href={nivel.checkout}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn('w-full', nivel.destaque ? 'btn-primary' : 'btn-outline')}
                    >
                      {nivel.acao}
                    </a>
                  ) : (
                    // Este pacote ainda não tem produto próprio na plataforma
                    // de pagamento. Mandar para o checkout de um curso avulso
                    // cobraria o valor errado — ver o aviso em courses.ts.
                    <>
                      <a
                        href={whatsappLink(
                          `Olá! Tenho interesse no ${nivel.titulo} (${nivel.composicao}), por ${nivel.preco}. Como faço para fechar?`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline w-full"
                      >
                        {nivel.acao}
                      </a>
                      <p className="mt-3 text-center text-[12.5px] text-brand-quiet">
                        Matrícula pela coordenação
                      </p>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Secao>

        <Secao cor="blue">
          <Cabecalho sobretitulo="Comparação" cor="blue" titulo="Lado a lado" />

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                Comparação entre os quatro caminhos de formação
              </caption>
              <thead>
                <tr className="border-b border-white/12">
                  <th
                    scope="col"
                    className="py-3 pr-4 text-[11.5px] font-semibold tracking-[0.1em] text-brand-quiet uppercase"
                  >
                    <span className="sr-only">Critério</span>
                  </th>
                  {niveis.map((nivel) => (
                    <th
                      key={nivel.numero}
                      scope="col"
                      className={cn(
                        'py-3 pr-4 text-[14px] font-semibold',
                        nivel.destaque ? 'text-brand-accent' : 'text-brand-cream',
                      )}
                    >
                      {nivel.titulo}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { rotulo: 'Preço', valores: niveis.map((n) => n.preco) },
                  { rotulo: 'Economia', valores: niveis.map((n) => n.economia ?? '—') },
                  { rotulo: 'Carga horária', valores: ['100h', '200h', '220h', '320h'] },
                  { rotulo: 'Simuladores', valores: ['1', '2', '2', '3'] },
                  { rotulo: 'Certificados', valores: ['1', '2', '2', '3'] },
                  {
                    rotulo: 'Nível final',
                    valores: [
                      'Competente',
                      'Terapeuta breve',
                      'Estrategista em PNL',
                      'Referência de mercado',
                    ],
                  },
                ].map((linha) => (
                  <tr key={linha.rotulo} className="border-b border-white/8 align-baseline">
                    <th
                      scope="row"
                      className="py-3.5 pr-4 text-[11.5px] font-semibold tracking-[0.1em] text-brand-quiet uppercase"
                    >
                      {linha.rotulo}
                    </th>
                    {linha.valores.map((valor, i) => (
                      <td
                        key={`${linha.rotulo}-${niveis[i].numero}`}
                        className={cn(
                          'py-3.5 pr-4 text-[13.5px] leading-snug',
                          niveis[i].destaque && 'text-brand-cream',
                        )}
                      >
                        {valor}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Secao>

        <Secao cor="accent" brilho brilhoEm="centro">
          <Cabecalho sobretitulo="Recomendação" titulo="Qual é o seu momento?" />

          <ol className="mt-10 border-t border-white/12">
            {[
              { situacao: 'Estou começando do zero', indicacao: niveis[0] },
              { situacao: 'Já atendo e quero resultado mais rápido', indicacao: niveis[1] },
              { situacao: 'Quero ser referência em PNL', indicacao: niveis[2] },
              { situacao: 'Quero a carreira inteira, sem escolher', indicacao: niveis[3] },
            ].map(({ situacao, indicacao }) => (
              <li
                key={situacao}
                className="grid gap-x-6 gap-y-1 border-b border-white/8 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline"
              >
                <span className="text-[15px] text-brand-cream">{situacao}</span>
                <span className="text-[13.5px]">
                  <span className="text-brand-accent">{indicacao.titulo}</span>
                  <span className="ml-3 font-semibold text-brand-quiet">{indicacao.preco}</span>
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-8 max-w-2xl text-[14px] leading-relaxed">
            Em qualquer nível: 7 dias de garantia incondicional. Acesse, teste o SENA e decida
            se é para você.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link to={routes.pnlPractitioner} className="btn-outline">
              Ver o Practitioner em detalhe
            </Link>
            <Link to={routes.home} className="btn-outline">
              Voltar às formações
            </Link>
          </div>
        </Secao>

        <Secao elevada>
          <Cabecalho sobretitulo="Perguntas" titulo="Dúvidas frequentes" />
          <div className="mt-10">
            <Faq items={perguntas} />
          </div>
        </Secao>

        <Secao>
          <AvaliacoesDoCurso courseId={courses.trilogia.slug} />
        </Secao>
      </main>
    </>
  );
}
