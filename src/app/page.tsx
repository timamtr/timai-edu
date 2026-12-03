import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Code2,
  FileCheck2,
  LineChart,
  ShieldCheck,
  Smartphone,
  Timer,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { DemoQuestions } from "@/components/landing/demo-questions";
import { CURRICULUM_OVERVIEW, SITE } from "@/config/site";

const TOPIC_COUNT = CURRICULUM_OVERVIEW.reduce((sum, s) => sum + s.topics.length, 0);

const FEATURES = [
  {
    icon: BookOpen,
    title: "Жүйелі теория",
    description:
      "Әр тақырып бойынша қысқа әрі түсінікті конспектілер, формулалар мен код мысалдары.",
  },
  {
    icon: ClipboardCheck,
    title: "Тақырыптық тесттер",
    description:
      "Әр тақырыпты оқығаннан кейін біліміңді бірден тексер, қателеріңнің талдауын көр.",
  },
  {
    icon: FileCheck2,
    title: "Бөлім бойынша бекіту тесті",
    description:
      "Бір бөлімді толық аяқтаған соң, бүкіл бөлімді қамтитын қорытынды тест тапсыр.",
  },
  {
    icon: Timer,
    title: "ҰБТ нұсқалары",
    description:
      "Таймермен, нақты ҰБТ форматында толық нұсқаларды тапсырып, емтиханға дайын бол.",
  },
  {
    icon: LineChart,
    title: "Жеке аналитика",
    description:
      "Әлсіз тақырыптарыңды автоматты түрде анықтап, балл динамикасын бақыла.",
  },
  {
    icon: ShieldCheck,
    title: "Әділ тексеру",
    description:
      "Жауаптар серверде тексеріледі, нәтижелер мен тарих жеке кабинетіңде сақталады.",
  },
];

const STEPS = [
  { title: "Тегін тіркел", description: "1 минутта email арқылы аккаунт аш." },
  { title: "Тақырыпты оқы", description: "Теорияны оқып, тақырыптық тест тапсыр." },
  { title: "Нұсқа тапсыр", description: "ҰБТ нұсқасын таймермен шешіп, деңгейіңді біл." },
];

const STATS = [
  { value: String(TOPIC_COUNT), label: "Тақырып" },
  { value: String(CURRICULUM_OVERVIEW.length), label: "Бөлім" },
  { value: "Тегін", label: "Барлық материалдар" },
  { value: "24/7", label: "Телефоннан да қолжетімді" },
];

const FAQ = [
  {
    q: "Платформа тегін бе?",
    a: "Иә. Теория, тақырыптық тесттер, бекіту тесттері және ҰБТ нұсқалары тегін қолжетімді.",
  },
  {
    q: "Кімге арналған?",
    a: "Информатика пәнінен ҰБТ тапсыратын 9–11 сынып оқушыларына. Барлық материалдар қазақ тілінде.",
  },
  {
    q: "Телефоннан қолдануға бола ма?",
    a: "Иә. Сайт телефонға бейімделген, оны басты экранға қосымша ретінде орнатуға да болады.",
  },
  {
    q: "Мұғалімдер қолдана ала ма?",
    a: "Әрине. Оқушыларыңызға сілтемені беріңіз — олар тақырыптар бойынша өз бетінше дайындала алады. Ұсыныстарыңызды бізге жазыңыз.",
  },
  {
    q: "Сұрақта қате тапсам не істеймін?",
    a: "Бізге байланыс арқылы жазыңыз — қатені тез түзетеміз. Сіздің пікіріңіз платформаны жақсартуға көмектеседі.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary px-3.5 py-1.5 text-xs font-semibold text-secondary-foreground">
              <span>Информатика • 9–11 сынып • ҰБТ • Тегін</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Информатикадан ҰБТ-ға{" "}
              <span className="text-primary">тегін дайындал</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Теория, тақырыптық тесттер, бөлім бойынша бекіту тесттері және ҰБТ
              нұсқалары — барлығы қазақ тілінде, бір платформада.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-[#233FA5] sm:w-auto"
              >
                Тегін бастау
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#demo"
                className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:w-auto"
              >
                Тіркелмей сынап көру
              </a>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section id="stats" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-primary sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Demo */}
        <section id="demo" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Өзіңді тексеріп көр
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Платформадағы сұрақтарға ұқсас 3 сұрақ. Тіркелу қажет емес.
            </p>
          </div>
          <div className="mt-10">
            <DemoQuestions />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-border bg-card/60 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Нәтижеге бағытталған оқу ортасы
              </h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">
                Артық ақпаратсыз, тек ҰБТ-да жоғары балл жинауға көмектесетін құралдар.
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-border bg-card p-6 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Қалай жұмыс істейді?
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-border bg-card p-6 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Curriculum */}
        <section id="topics" className="border-t border-border bg-card/60 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                ҰБТ бағдарламасының барлық бөлімдері
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                {CURRICULUM_OVERVIEW.length} бөлім, {TOPIC_COUNT} тақырып — ҰБТ тақырыптық
                құрылымы бойынша.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CURRICULUM_OVERVIEW.map((sec, si) => (
                <div key={sec.section} className="rounded-xl border border-border bg-card p-5">
                  <div className="text-xs font-semibold text-primary">
                    {String(si + 1).padStart(2, "0")}-бөлім
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-foreground">{sec.section}</h3>
                  <ul className="mt-3 space-y-1.5">
                    {sec.topics.map((t) => (
                      <li key={t} className="flex gap-2 text-sm text-muted-foreground">
                        <Code2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About + FAQ */}
        <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Жоба туралы
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {SITE.name} — қазақ тілінде оқитын оқушылардың информатикадан ҰБТ-ға сапалы
              әрі тегін дайындалуы үшін жасалған платформа. Жобаның авторы — {SITE.author}.
              Материалдар үнемі толықтырылып отырады.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <Smartphone className="h-4 w-4 text-primary" />
              Телефонға қосымша ретінде орнатуға болады
            </div>
          </div>

          <div className="space-y-3">
            {FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-border bg-card p-4 open:shadow-xs"
              >
                <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                  <span className="flex items-center justify-between gap-3">
                    {item.q}
                    <span className="text-primary transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground shadow-sm sm:px-12">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Бүгіннен бастап жүйелі дайындал
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85 sm:text-base">
              Тегін тіркеліп, алғашқы тақырыптық тестіңді тапсыр және өз деңгейіңді біл.
            </p>
            <div className="mt-7">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm transition-colors hover:bg-white/90"
              >
                Тегін тіркелу
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
