import type { SyntheticEvent } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Hammer,
  LayoutGrid,
  MessageCircle,
  Palette,
  Phone,
  Ruler,
  ShieldCheck,
  Sofa,
  Sparkles,
  Store,
  Trees,
} from 'lucide-react'

const phoneDisplay = '8 920 049-60-03'
const phoneHref = 'tel:+79200496003'
const whatsappHref = 'https://wa.me/79200496003'
const vkGroupUrl = 'https://vk.com/club228127102'
const vkPostUrl = 'https://vk.com/wall-228127102_55'
const fallbackImage = 'https://placehold.co/1200x900/1f1712/f8efe3.png?text=Sukhov+Family+Furniture'
const vkKitchenImage =
  'https://sun9-68.userapi.com/s/v1/ig2/hvv5tfRwqnur9KrIW042FR583oF6Z5Q3A8FEsvAqVwe2VG3E3oXCZL--6ouW5RE1k5B3F_GbnAvz_lgUqc9Qahuv.jpg?quality=95&crop=128,0,1024,576&as=1024x576&from=bu'

const heroMetrics = [
  ['10+', 'лет актуальности в фокусе'],
  ['24/7', 'статичный сайт без серверных зависимостей'],
  ['1', 'семейная мастерская с вниманием к деталям'],
]

const values = [
  {
    icon: ShieldCheck,
    title: 'Долговечность вместо тренда',
    text: 'Спокойная эстетика, натуральные оттенки и решения, которые не захочется менять через несколько сезонов.',
  },
  {
    icon: LayoutGrid,
    title: 'Эргономика для жизни',
    text: 'Рабочие зоны, глубокие системы хранения и встроенная техника планируются под реальные привычки семьи.',
  },
  {
    icon: Sparkles,
    title: 'Премиальный визуальный порядок',
    text: 'Матовые фасады, стеклянные акценты и чистые линии создают ощущение статуса без визуального шума.',
  },
]

const services = [
  {
    icon: Store,
    title: 'Кухни на заказ',
    text: 'Г-образные, прямые и индивидуальные композиции с продуманным хранением, техникой и рабочей зоной.',
  },
  {
    icon: Sofa,
    title: 'Корпусная мебель',
    text: 'Мебель для кухни, гостиной, прихожей и других зон, где важны точные размеры и единый стиль.',
  },
  {
    icon: Palette,
    title: 'Дизайн и комплектация',
    text: 'Подбор фасадов, древесных текстур, стекла, фурнитуры и деталей под интерьер дома или квартиры.',
  },
]

const process = [
  ['01', 'Знакомство', 'Обсуждаем помещение, стиль, задачи хранения и бюджетные рамки.'],
  ['02', 'Планирование', 'Собираем размеры, продумываем эргономику, модули и технику.'],
  ['03', 'Производство', 'Готовим мебель под проект с вниманием к фасадам, стыкам и фурнитуре.'],
  ['04', 'Монтаж', 'Устанавливаем, регулируем и доводим детали до аккуратного результата.'],
]

const gallery = [
  {
    src: vkKitchenImage,
    title: 'Светлая кухня вне краткосрочных трендов',
    label: 'VK проект',
  },
  {
    src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=82',
    title: 'Теплые древесные фактуры и чистые линии',
    label: 'Интерьерная подача',
  },
  {
    src: 'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1200&q=82',
    title: 'Практичное хранение без визуального шума',
    label: 'Референс качества',
  },
]

const features = [
  'глубокие выдвижные системы хранения',
  'интеграция техники в единую композицию',
  'матовые фасады и спокойная древесная гамма',
  'стеклянные вставки для глубины интерьера',
  'удобные рабочие зоны для ежедневной готовки',
  'индивидуальная посадка мебели по помещению',
]

function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.src = fallbackImage
}

function App() {
  return (
    <main className="overflow-hidden text-stone-950">
      <section className="relative min-h-screen px-6 py-6 sm:px-10 lg:px-12">
        <div className="absolute inset-0 -z-10 wood-grain" aria-hidden="true" />
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-5 rounded-full border border-stone-900/10 bg-white/70 px-5 py-3 shadow-sm backdrop-blur-md">
          <a href="#top" className="flex items-center gap-3" aria-label="Семейная мебель Суховых">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-950 text-lg font-semibold text-amber-200">
              С
            </span>
            <span className="hidden text-sm font-semibold uppercase tracking-widest text-stone-700 sm:block">
              Семейная мебель Суховых
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-stone-700 md:flex">
            <a href="#services" className="hover:text-stone-950">Услуги</a>
            <a href="#craft" className="hover:text-stone-950">Подход</a>
            <a href="#portfolio" className="hover:text-stone-950">Примеры</a>
            <a href="#contacts" className="hover:text-stone-950">Контакты</a>
          </div>
          <a
            href={phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-amber-100 shadow-lg shadow-stone-900/20 transition hover:bg-stone-800"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">{phoneDisplay}</span>
            <span className="sm:hidden">Позвонить</span>
          </a>
        </nav>

        <div id="top" className="mx-auto grid max-w-7xl gap-12 pb-16 pt-16 lg:grid-cols-2 lg:items-center lg:pt-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-800/20 bg-amber-100/70 px-4 py-2 text-sm font-semibold text-amber-950">
              <Sparkles className="h-4 w-4" />
              Кухни и мебель на заказ для спокойных статусных интерьеров
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-stone-950 sm:text-6xl lg:text-7xl">
              Мебель, которую не хочется менять через 10 лет
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-700 sm:text-xl">
              Семейная мебель Суховых проектирует кухни и корпусную мебель для реальной
              семейной жизни: с точной эргономикой, глубоким хранением, натуральными
              оттенками и аккуратной интеграцией техники.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-stone-950 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-stone-900/20 transition hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Обсудить проект
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href={vkGroupUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-stone-900/15 bg-white/80 px-7 py-4 text-base font-semibold text-stone-950 transition hover:-translate-y-0.5 hover:bg-white"
              >
                Смотреть VK группу
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
            <dl className="mt-12 grid gap-4 sm:grid-cols-3">
              {heroMetrics.map(([value, label]) => (
                <div key={value} className="rounded-3xl border border-stone-900/10 bg-white/55 p-5 backdrop-blur">
                  <dt className="text-3xl font-semibold text-stone-950">{value}</dt>
                  <dd className="mt-2 text-sm leading-5 text-stone-600">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 -z-10 rounded-full bg-amber-400/20 blur-3xl" aria-hidden="true" />
            <div className="glass-card rounded-3xl p-3 sm:p-4">
              <img
                src={vkKitchenImage}
                onError={handleImageError}
                alt="Светлая кухня с древесной текстурой от Семейной мебели Суховых"
                className="h-full min-h-96 w-full rounded-2xl object-cover"
              />
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-stone-950 p-4 text-amber-50">
                  <Trees className="mb-3 h-5 w-5 text-amber-200" />
                  <p className="text-sm font-semibold">Древесные оттенки</p>
                </div>
                <div className="rounded-2xl bg-white/75 p-4 text-stone-800">
                  <Ruler className="mb-3 h-5 w-5 text-amber-800" />
                  <p className="text-sm font-semibold">Точная эргономика</p>
                </div>
                <div className="rounded-2xl bg-white/75 p-4 text-stone-800">
                  <Clock3 className="mb-3 h-5 w-5 text-amber-800" />
                  <p className="text-sm font-semibold">Вне сезонных трендов</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-950 px-6 py-20 text-amber-50 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-3 lg:items-end">
            <div className="lg:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">Философия</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Дороже всего — спокойствие, порядок и вещь, сделанная надолго
              </h2>
            </div>
            <p className="text-lg leading-8 text-stone-300">
              Премиальная мебель не должна спорить с домом. Она поддерживает ритм жизни:
              утро на кухне, семейные вечера, хранение без хаоса и интерьер, который не устает.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <Icon className="h-8 w-8 text-amber-300" />
                <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-4 leading-7 text-stone-300">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="px-6 py-24 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-800">Что делаем</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
              Индивидуальная мебель под пространство, привычки и стиль семьи
            </h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-3xl border border-stone-900/10 bg-white/70 p-8 shadow-xl shadow-stone-900/5 backdrop-blur">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-7 text-2xl font-semibold text-stone-950">{title}</h3>
                <p className="mt-4 leading-7 text-stone-700">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="craft" className="bg-white px-6 py-24 sm:px-10 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-800">Подход</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
              От идеи до установленной мебели — без случайных решений
            </h2>
            <p className="mt-6 text-lg leading-8 text-stone-700">
              Хорошая кухня складывается из незаметных деталей: высоты, проходов, фурнитуры,
              логики ящиков, расположения техники и материалов, которые выдерживают ежедневный ритм.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-3 rounded-2xl bg-stone-50 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                  <span className="text-sm font-medium leading-6 text-stone-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            {process.map(([number, title, text]) => (
              <article key={number} className="group flex gap-5 rounded-3xl border border-stone-900/10 bg-stone-50 p-6 transition hover:-translate-y-1 hover:bg-amber-50">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-stone-950 font-semibold text-amber-100">
                  {number}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-stone-950">{title}</h3>
                  <p className="mt-2 leading-7 text-stone-700">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="px-6 py-24 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-amber-800">Визуальный стиль</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
                Красивые фактуры, мягкий свет и спокойная геометрия
              </h2>
            </div>
            <a
              href={vkPostUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-stone-900/15 bg-white/80 px-6 py-3 font-semibold text-stone-950 transition hover:bg-white"
            >
              Исходный пост VK
              <ExternalLink className="h-5 w-5" />
            </a>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {gallery.map((item) => (
              <article key={item.title} className="group overflow-hidden rounded-3xl bg-stone-950 shadow-2xl shadow-stone-900/10">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.src}
                    onError={handleImageError}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-white">
                  <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">{item.label}</p>
                  <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-10 sm:px-10 lg:px-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-stone-950 text-white shadow-2xl shadow-stone-900/20">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12 lg:p-16">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-200">
                <MessageCircle className="h-4 w-4" />
                VK и телефон для связи
              </div>
              <h2 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
                Хотите кухню в современном минимализме или теплой интерьерной классике?
              </h2>
              <p className="mt-6 text-lg leading-8 text-stone-300">
                Напишите во ВКонтакте или позвоните. Можно отправить размеры помещения,
                фото интерьера и пожелания по материалам — так проще быстро обсудить проект.
              </p>
              <div id="contacts" className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={phoneHref}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-amber-200 px-7 py-4 font-semibold text-stone-950 transition hover:bg-amber-100"
                >
                  <Phone className="h-5 w-5" />
                  {phoneDisplay}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="relative min-h-96 bg-amber-100">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=82"
                onError={handleImageError}
                alt="Уютный интерьер с мебелью в теплых натуральных оттенках"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/90 p-6 text-stone-950 backdrop-blur">
                <Hammer className="h-7 w-7 text-amber-800" />
                <p className="mt-3 text-lg font-semibold">Мебель, сделанная не для фото, а для реальной жизни.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-6 py-10 sm:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 border-t border-stone-900/10 pt-8 text-sm text-stone-600 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Семейная мебель Суховых. Кухни и мебель на заказ.</p>
          <div className="flex flex-wrap gap-4 font-medium text-stone-800">
            <a href={vkGroupUrl} target="_blank" rel="noreferrer" className="hover:text-stone-950">
              VK группа
            </a>
            <a href={vkPostUrl} target="_blank" rel="noreferrer" className="hover:text-stone-950">
              VK пост
            </a>
            <a href={phoneHref} className="hover:text-stone-950">
              {phoneDisplay}
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
