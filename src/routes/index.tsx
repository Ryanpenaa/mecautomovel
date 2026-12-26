import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Star, X, ArrowLeft, ArrowRight, Check, ChevronDown, CircleCheck, Cog, GraduationCap, ShieldCheck, PlayCircle, BookOpen, Infinity as InfinityIcon, Disc3, Fuel, ScanLine, ClipboardCheck, CircuitBoard, BatteryCharging, CircleGauge, Workflow, Waypoints } from "lucide-react";
import { offer } from "../lib/offer-pt";
import { handleCheckoutClick } from "../lib/trackup-pt";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Formação em Mecânica Automóvel | Aprenda Online" },
    { name: "description", content: "Mais de 80 videoaulas práticas de mecânica automóvel. Aprenda motores, travões, eletricidade, suspensão e diagnóstico ao seu ritmo." },
    { property: "og:title", content: "Formação em Mecânica Automóvel" },
    { property: "og:description", content: "Aprenda mecânica automóvel desde o início, ao seu ritmo." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

const modules = [
  { title: "Motores a gasolina e diesel", icon: Cog, detail: "Conheça os principais componentes e o funcionamento do motor." },
  { title: "Sistema de alimentação", icon: Fuel, detail: "Compreenda o circuito de alimentação de combustível." },
  { title: "Injeção eletrónica", icon: CircuitBoard, detail: "Explore sensores, atuadores e gestão eletrónica." },
  { title: "Sistema elétrico automóvel", icon: BatteryCharging, detail: "Aprenda os fundamentos dos circuitos elétricos do carro." },
  { title: "Sistema de travagem", icon: Disc3, detail: "Conheça os componentes dos travões e a sua manutenção." },
  { title: "Suspensão e direção", icon: CircleGauge, detail: "Identifique os principais componentes destes sistemas." },
  { title: "Embraiagem e caixa de velocidades", icon: Workflow, detail: "Descubra como funciona a ligação entre motor e caixa." },
  { title: "Transmissão automóvel", icon: Waypoints, detail: "Entenda como a força chega às rodas." },
  { title: "Manutenção preventiva", icon: ClipboardCheck, detail: "Saiba quais as verificações e revisões habituais." },
  { title: "Diagnóstico de avarias", icon: ScanLine, detail: "Conheça procedimentos básicos de identificação de falhas." },
];
const faq = [
  ["Preciso de experiência para começar?","Não. A formação começa pelos fundamentos e foi pensada também para quem nunca estudou mecânica automóvel."],
  ["Como posso assistir às aulas?","A formação é online e pode ser consultada no telemóvel, tablet ou computador, com ligação à Internet."],
  ["Durante quanto tempo tenho acesso?","Acesso vitalício."],
  ["Recebo um certificado?","O Plano Profissional inclui um certificado digital de conclusão."],
  ["Qual é a diferença entre os planos?","Ambos incluem mais de 80 videoaulas e acesso vitalício. O Plano Profissional inclui também certificado digital de conclusão, materiais de apoio em PDF e 10 bónus."],
  ["Como funciona a garantia de 21 dias?","A formação inclui um prazo de 21 dias para solicitar o reembolso através da Hotmart, contado segundo as condições da compra. Este prazo não limita os direitos legais do consumidor, incluindo o direito de livre resolução quando aplicável."],
  ["Como faço a inscrição?","A inscrição é realizada através da plataforma Hotmart. Após a confirmação da compra, recebe as instruções para aceder à formação."],
];
function Cta({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <a href="#planos" className={`inline-flex w-full sm:w-auto min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-extrabold tracking-wide transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 ${dark ? "bg-slate-950 text-white hover:bg-slate-800" : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-900/10"}`}>{children}<ArrowRight size={18}/></a>;
}
function Heading({ eyebrow, title, desc }: { eyebrow?: string; title: string; desc?: string }) {
  return <div className="mx-auto mb-7 max-w-3xl text-center">{eyebrow && <p className="mb-3 text-xs font-extrabold tracking-[0.22em] text-amber-600">{eyebrow}</p>}<h2 className="text-2xl font-black leading-tight sm:text-3xl tracking-tight text-slate-950 lg:text-4xl">{title}</h2>{desc && <p className="mt-4 text-base leading-relaxed text-slate-600">{desc}</p>}</div>;
}
function VehicleArt() {
  return <div className="relative mx-auto w-full max-w-3xl">
    <img
      src="/mecanica-automovel-hero.webp"
      width={1920}
      height={1088}
      alt="Formação em Mecânica Automóvel: caixa do curso, livros de mecânica, computador com videoaulas, tablet com sistema de travagem e smartphone com aulas, numa bancada de oficina com um automóvel de capô aberto ao fundo"
      loading="eager"
      fetchPriority="high"
      decoding="async"
      className="w-full rounded-[1.25rem] border border-slate-200 shadow-xl"
    />
  </div>;
}
const studentReviews = [
  { name: "Guilherme da Paz", image: "https://mecanicoautomotiva.lovable.app/__l5e/assets-v1/5ad4430d-077f-40ed-a8ac-f44fa11d4f01/guilherme.webp", review: "Curso 5 estrelas, muito bom. Voltei só para comentar porque, quando comprei, estava com muito medo de ser golpe." },
  { name: "Jennifer S. Luz", image: "https://mecanicoautomotiva.lovable.app/__l5e/assets-v1/27556a6b-1d2f-4c61-9e0b-85fe70542fbb/jennifer.webp", review: "Recomendo muito mesmo. Realizei o curso e peguei meu certificado." },
  { name: "Carlos Gomes", image: "https://mecanicoautomotiva.lovable.app/__l5e/assets-v1/0336291c-4504-4a17-aa34-9d751c1321ab/carlos.webp", review: "Revisei principalmente pelo material ilustrado e pelas apostilas. Muito bom o curso todo." },
];

const bonusTopics = [
  "Manual completo de mecânica automóvel",
  "Tabelas de binários de aperto e especificações",
  "Guia de diagnóstico de avarias",
  "Guia de distribuição e sincronismo do motor",
  "Manual de ferramentas essenciais",
  "Checklist de montagem e verificação",
  "Guia de eletricidade automóvel",
  "Guia de injeção eletrónica",
  "Manual de manutenção preventiva",
  "Guia de travões, suspensão e direção",
];

const samplePages = [
  { src: "/materiais/1.webp", title: "Sistema de travagem" },
  { src: "/materiais/2.webp", title: "Sistema de arrefecimento" },
  { src: "/materiais/3.webp", title: "Revisão preventiva e mudança de óleo" },
  { src: "/materiais/4.webp", title: "Lista de verificação da revisão" },
  { src: "/materiais/5.webp", title: "Diagnóstico de avarias" },
];

function MaterialPreview() {
  const [page, setPage] = useState(0);
  const current = samplePages[page] ?? samplePages[0]!;
  function changePage(step: number) {
    setPage(previous => (previous + step + samplePages.length) % samplePages.length);
  }
  return (
    <section aria-labelledby="preview-title" className="border-y border-slate-200 bg-slate-100 px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 text-center">
          <h2 id="preview-title" className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Veja os materiais por dentro</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">Explore exemplos ilustrados dos materiais de estudo, na versão original em português do Brasil.</p>
        </div>
        <div className="grid items-center gap-5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-6 md:grid-cols-[1fr_0.9fr] md:gap-8">
          <div className="mx-auto w-full max-w-[350px]">
            <a href={current.src} target="_blank" rel="noopener noreferrer" aria-label={"Abrir imagem: " + current.title} className="block overflow-hidden rounded-lg border border-slate-200 bg-white focus-visible:outline-2 focus-visible:outline-amber-500">
              <img key={current.src} src={current.src} alt={"Amostra ilustrada: " + current.title} width={1024} height={1536} loading="lazy" decoding="async" className="block aspect-[2/3] h-auto w-full object-contain"/>
            </a>
            <div className="mt-3 flex items-center justify-between gap-2">
              <button type="button" aria-label="Página anterior" onClick={() => changePage(-1)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white hover:bg-slate-700"><ArrowLeft size={19}/></button>
              <span aria-live="polite" className="text-sm font-bold text-slate-700">Página {page + 1} de {samplePages.length}</span>
              <button type="button" aria-label="Próxima página" onClick={() => changePage(1)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white hover:bg-slate-700"><ArrowRight size={19}/></button>
            </div>
          </div>
          <div className="px-1 pb-3 sm:px-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">Escolha uma página</p>
            <div className="space-y-2">{samplePages.map((item, index) => (
              <button key={item.src} type="button" aria-pressed={index === page} onClick={() => setPage(index)} className={"flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition " + (index === page ? "border-amber-400 bg-amber-50 text-slate-950" : "border-slate-200 text-slate-600 hover:bg-slate-50")}>
                <BookOpen size={17} className="shrink-0"/><span className="flex-1">{item.title}</span>{index === page && <CircleCheck size={17} className="shrink-0 text-emerald-600"/>}
              </button>
            ))}</div>
            <p className="mt-3 text-xs text-slate-500">Toque na imagem para a ampliar. Materiais de apoio disponíveis no Plano Profissional.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StudentReviews() {
  const [active, setActive] = useState(0);
  const student = studentReviews[active] ?? studentReviews[0]!;
  function change(step: number) {
    setActive(previous => (previous + step + studentReviews.length) % studentReviews.length);
  }
  return (
    <section aria-labelledby="reviews-title" className="bg-white px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <h2 id="reviews-title" className="text-center text-2xl font-black tracking-tight sm:text-3xl">O que dizem os alunos</h2>
        <p className="mt-2 text-center text-sm text-slate-600">Avaliações da formação brasileira, nos comentários originais.</p>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
          <div aria-live="polite" aria-atomic="true">
            <div className="flex items-center gap-3">
              <img src={student.image} width={52} height={52} alt="" loading="lazy" decoding="async" className="h-13 w-13 rounded-full bg-slate-200 object-cover"/>
              <div><h3 className="font-extrabold">{student.name}</h3><div className="mt-1 flex gap-0.5 text-amber-500" role="img" aria-label="5 de 5 estrelas">{[1,2,3,4,5].map(n => <Star key={n} size={15} fill="currentColor"/>)}</div></div>
            </div>
            <p className="mt-3 min-h-20 text-sm leading-relaxed text-slate-700 sm:text-base">{student.review}</p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <button type="button" aria-label="Avaliação anterior" onClick={() => change(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-amber-50"><ArrowLeft size={18}/></button>
            <span className="text-xs font-semibold text-slate-600">{active + 1} de {studentReviews.length}</span>
            <button type="button" aria-label="Avaliação seguinte" onClick={() => change(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white hover:bg-amber-50"><ArrowRight size={18}/></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const [opened, setOpened] = useState<number | null>(0);
  const [showUpgrade, setShowUpgrade] = useState(false);
  useEffect(() => {
    if (!showUpgrade) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowUpgrade(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showUpgrade]);

  return <main className="min-h-screen bg-white text-slate-900">
    <div className="bg-slate-950 px-3 py-2.5 text-center text-xs font-bold text-white sm:text-sm">Formação online · Pagamento único · Acesso vitalício</div>
    <header className="bg-white px-4 pb-9 pt-6 text-slate-950 sm:pb-12 sm:pt-10">
      <div className="mx-auto grid max-w-6xl items-center gap-5 text-center md:grid-cols-2 md:gap-10 md:text-left">
        <div className="md:col-start-1 md:row-start-1 md:self-end">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-700"><GraduationCap size={18}/> Formação em Mecânica Automóvel</p>
            <h1 className="text-[clamp(1.9rem,5vw,3.15rem)] font-black leading-[1.13] tracking-tight">Aprenda Mecânica Automóvel do Zero com <span className="text-amber-600">Mais de 80 Videoaulas Práticas</span></h1>
        </div>
        <div className="md:col-start-2 md:row-span-2 md:row-start-1"><VehicleArt/></div>
        <div className="md:col-start-1 md:row-start-2 md:self-start">
            <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 md:mx-0 md:text-lg">Aprenda motores, travões, suspensão, injeção eletrónica e diagnóstico automóvel, mesmo sem experiência. Estude ao seu ritmo, no telemóvel ou computador.</p>
            <div className="mt-5"><Cta>QUERO COMEÇAR AGORA</Cta></div>
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-600 md:justify-start"><span className="flex items-center gap-1"><ShieldCheck size={15} className="text-emerald-600"/> Compra segura pela Hotmart</span><span>21 dias de garantia</span></p>
        </div>
      </div>
    </header>

    <section id="conteudo" className="scroll-mt-5 border-t border-slate-100 bg-white px-4 py-9 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <Heading title="Tudo o que precisa para começar" desc="Conheça os principais sistemas do automóvel e aprenda desde os fundamentos, sem experiência prévia."/>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {Icon: PlayCircle, title: "80+ videoaulas", desc: "Aulas sobre os principais sistemas do automóvel."},
            {Icon: GraduationCap, title: "Do zero ao avançado", desc: "Aprenda passo a passo, ao seu ritmo."},
            {Icon: BookOpen, title: "Materiais de apoio", desc: "Guias e manuais em PDF no Plano Profissional."},
            {Icon: InfinityIcon, title: "Acesso vitalício", desc: "Estude onde e quando quiser."},
          ].map(({Icon, title, desc}) => (
            <article key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:p-5">
              <Icon size={26} className="mb-3 text-amber-600"/>
              <h3 className="text-sm font-black sm:text-base">{title}</h3><p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{desc}</p>
            </article>
          ))}
        </div>
        <details className="mt-5 rounded-xl border border-slate-200 bg-white">
          <summary className="group flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-4 text-sm font-bold text-slate-950 sm:text-base">Consultar os 10 módulos da formação <ChevronDown size={20} className="shrink-0 transition group-open:rotate-180"/></summary>
          <div className="grid gap-2 border-t border-slate-200 p-3 sm:grid-cols-2 sm:p-4">{modules.map(({title, icon: Icon, detail}) => (
            <article key={title} className="flex gap-3 rounded-lg bg-slate-50 p-3"><Icon size={21} className="mt-0.5 shrink-0 text-amber-600"/><div><h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-xs text-slate-600">{detail}</p></div></article>
          ))}</div>
        </details>
      </div>
    </section>

    <MaterialPreview/>
    <StudentReviews/>

    {/* Planos e preços */}
    <section id="planos" className="scroll-mt-4 bg-slate-950 px-4 py-11 text-white sm:py-14"><div className="mx-auto max-w-5xl"><div className="[&_h2]:text-white [&_p]:text-slate-300"><Heading title="Escolha Como Quer Começar" desc="Escolha a formação que mais faz sentido para si. Pagamento único."/></div><div className="grid items-start gap-8 md:grid-cols-2">
      <div className="rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-7"><h3 className="text-xl font-black">PLANO BÁSICO</h3><p className="mt-1 text-sm text-slate-300">Para começar a aprender.</p><p className="mt-5 text-5xl font-black">{offer.basic.price.toLocaleString("pt-PT",{style:"currency",currency:"EUR"})}</p><p className="mt-1 text-xs font-semibold text-slate-300">Pagamento único · Acesso vitalício</p><ul className="my-5 space-y-3">{["Mais de 80 videoaulas","Formação 100% online","Acesso vitalício"].map(t=><li key={t} className="flex gap-3"><Check className="shrink-0 text-amber-400"/>{t}</li>)}</ul><button type="button" onClick={() => setShowUpgrade(true)} className="w-full min-h-12 rounded-xl border border-white/30 bg-white px-4 py-4 font-extrabold text-slate-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400">COMEÇAR COM O BÁSICO</button><p className="mt-3 text-center text-xs text-slate-300">Compra segura através da Hotmart · Garantia de 21 dias</p></div>
      <div className="relative overflow-visible rounded-3xl border-[3px] border-amber-400 bg-white p-5 text-slate-950 shadow-[0_0_55px_rgba(251,191,36,.20)] sm:p-9">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-5 py-2 text-xs font-black tracking-wide text-slate-950 shadow-sm">⭐ MAIS COMPLETO</div>
        <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.15em] text-amber-700">Formação + Materiais + 10 Bónus</p>
        <h3 className="mt-2 text-2xl font-black">PLANO PROFISSIONAL</h3>
        <p className="mt-2 text-sm text-slate-600">A formação completa para aprender, praticar e consultar sempre que precisar.</p>
        <div className="mt-5 rounded-2xl bg-amber-50 px-4 py-4 text-center ring-1 ring-amber-200">
          <p className="text-xs font-bold uppercase tracking-wide text-amber-800">Tudo incluído por</p>
          <p className="mt-1 text-5xl font-black tracking-tight text-slate-950">{offer.professional.price.toLocaleString("pt-PT",{style:"currency",currency:"EUR"})}</p>
          <p className="mt-1 text-xs font-semibold text-slate-600">Pagamento único · Acesso vitalício</p>
        </div>
        <ul className="mt-6 space-y-3 text-sm font-semibold sm:text-base">
          {["Mais de 80 videoaulas práticas","Certificado digital de conclusão","Acesso vitalício à formação","Materiais de apoio em PDF"].map(t=><li key={t} className="flex items-start gap-2.5"><CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"/><span>{t}</span></li>)}
        </ul>

        <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 sm:p-4">
          <h4 className="text-base font-black text-slate-950">+ 10 Bónus exclusivos</h4>
          <img src="/bonus-mecanica-automovel.webp" width={1920} height={1080} loading="lazy" decoding="async" className="mt-3 block h-auto w-full rounded-lg" alt="Apresentação ilustrativa dos dez materiais complementares do Plano Profissional"/>
          <p className="mt-3 text-xs font-bold text-slate-700">Temas apresentados nos materiais:</p>
          <ul className="mt-2 space-y-2">{bonusTopics.map(topic => <li key={topic} className="flex items-start gap-2 text-xs font-semibold leading-snug text-slate-800 sm:text-sm"><Check size={16} className="mt-0.5 shrink-0 text-emerald-600"/>{topic}</li>)}</ul>
        </div>
        <a href={offer.professional.checkoutUrl} data-trackup-value={offer.professional.price} data-trackup-currency="EUR" onClick={(event) => handleCheckoutClick(event, offer.professional.price)} className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-4 text-center text-sm font-black text-white shadow-lg shadow-emerald-700/15 transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:text-base">QUERO O PLANO PROFISSIONAL <ArrowRight size={19}/></a>
        <p className="mt-3 text-center text-xs font-medium text-slate-500">Compra segura através da Hotmart · Garantia de 21 dias</p>
      </div>
    </div></div></section>

    {showUpgrade && (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowUpgrade(false); }}>
        <section role="dialog" aria-modal="true" aria-labelledby="upgrade-title" aria-describedby="upgrade-desc" className="relative my-auto w-full max-w-md rounded-3xl bg-white p-6 text-center text-slate-950 shadow-2xl sm:p-9">
          <button type="button" onClick={() => setShowUpgrade(false)} aria-label="Fechar oferta" className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"><X size={22}/></button>
          <p className="mb-3 inline-flex rounded-full bg-amber-100 px-4 py-2 text-xs font-extrabold tracking-wide text-amber-800">UMA OFERTA PARA SI</p>
          <h2 id="upgrade-title" className="text-2xl font-black leading-tight sm:text-3xl">Leve a Formação Profissional por apenas {offer.professionalUpgrade.price.toLocaleString("pt-PT",{style:"currency",currency:"EUR"})}</h2>
          <p id="upgrade-desc" className="mt-4 text-sm leading-relaxed text-slate-600">Por mais {(offer.professionalUpgrade.price - offer.basic.price).toLocaleString("pt-PT",{style:"currency",currency:"EUR"})} em relação ao Plano Básico, tenha acesso ao Plano Profissional, com certificado digital de conclusão, materiais de apoio e 10 bónus.</p>
          <div className="mt-5 flex items-baseline justify-center gap-3">
            <span className="text-lg text-slate-400 line-through">{offer.professional.price.toLocaleString("pt-PT", { style: "currency", currency: "EUR" })}</span>
            <strong className="text-4xl font-black text-emerald-700">{offer.professionalUpgrade.price.toLocaleString("pt-PT", { style: "currency", currency: "EUR" })}</strong>
          </div>
          <p className="mt-2 text-sm font-bold text-emerald-700">Poupe {(offer.professional.price - offer.professionalUpgrade.price).toLocaleString("pt-PT",{style:"currency",currency:"EUR"})} no Plano Profissional</p>
          <a href={offer.professionalUpgrade.checkoutUrl} data-trackup-value={offer.professionalUpgrade.price} data-trackup-currency="EUR" onClick={(event) => handleCheckoutClick(event, offer.professionalUpgrade.price)} className="mt-7 flex min-h-12 w-full items-center justify-center rounded-xl bg-amber-400 px-4 py-4 text-center font-black text-slate-950 transition hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">SIM, QUERO O PROFISSIONAL POR {offer.professionalUpgrade.price.toLocaleString("pt-PT",{style:"currency",currency:"EUR"})}</a>
          <a href={offer.basic.checkoutUrl} data-trackup-value={offer.basic.price} data-trackup-currency="EUR" onClick={(event) => handleCheckoutClick(event, offer.basic.price)} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-bold text-slate-600 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">Não, continuar com o Básico por {offer.basic.price.toLocaleString("pt-PT",{style:"currency",currency:"EUR"})}</a>
        </section>
      </div>
    )}


    <section aria-labelledby="garantia-title" className="bg-slate-50 px-4 py-10 sm:py-12">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-center sm:flex-row sm:p-7 sm:text-left">
        <img src="/garantia-21-dias.webp" alt="Selo de garantia incondicional de 21 dias" width={366} height={344} loading="lazy" decoding="async" className="h-auto w-36 shrink-0 object-contain sm:w-44"/>
        <div><h2 id="garantia-title" className="text-2xl font-black">21 dias de garantia</h2><p className="mt-2 text-sm leading-relaxed text-slate-600">Se a formação não corresponder às suas expectativas, pode solicitar o reembolso através da Hotmart no prazo de 21 dias, de acordo com as condições da compra. Os seus direitos legais enquanto consumidor mantêm-se.</p></div>
      </div>
    </section>
    {/* Formador */}
    <section className="mx-auto max-w-5xl px-4 py-9 sm:py-12">
      <Heading title="Conheça o Seu Formador"/>
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-7">
        <img src="data:image/webp;base64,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" width={160} height={160} loading="lazy" alt="Fotografia de João Emanuel numa oficina de mecânica automóvel" className="h-40 w-40 shrink-0 rounded-2xl object-cover shadow-md sm:h-48 sm:w-48"/>
        <div className="text-center sm:text-left">
          <h3 className="text-2xl font-black text-slate-950">João Emanuel</h3>
          <p className="mt-3 leading-relaxed text-slate-600">Profissional da área automóvel com 16 anos de experiência no mercado, João Emanuel reúne conhecimentos práticos em mecânica, manutenção e diagnóstico de veículos.</p>
          <p className="mt-3 leading-relaxed text-slate-600">Nesta formação, partilha esses conhecimentos de forma simples, direta e passo a passo, especialmente para quem está a começar do zero.</p>

        </div>
      </div>
    </section>

    {/* BLOCO 11 FAQ */}
    <section className="bg-slate-100 px-4 py-10 sm:py-12"><div className="mx-auto max-w-3xl"><Heading title="Perguntas Frequentes"/><div className="space-y-3">{faq.map(([question,answer],i)=><div key={question} className="overflow-hidden rounded-xl border border-slate-200 bg-white"><button type="button" aria-expanded={opened===i} aria-controls={`answer-${i}`} onClick={()=>setOpened(opened===i?null:i)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold"><span>{question}</span><ChevronDown size={19} className={`shrink-0 transition-transform ${opened===i?"rotate-180":""}`}/></button>{opened===i && <p id={`answer-${i}`} className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{answer}</p>}</div>)}</div></div></section>


    <section className="bg-white px-4 py-8 text-center sm:py-12">
      <Cta>ESCOLHER O MEU PLANO</Cta>
      <p className="mt-3 text-xs text-slate-500">Compra segura através da Hotmart · Garantia de 21 dias</p>
    </section>
    <footer className="bg-slate-950 px-5 py-6 text-center text-xs text-white">Formação em Mecânica Automóvel</footer>
  </main>;
}
