# PROJECT MEMORY — Лендинг-резюме «Алена Морозова»

> Файл-передача для новой ветки / новой сессии. Здесь вся структура, логика, визуал,
> контент и правила проекта. Читается как единственный источник правды по лендингу.
> Дата последней сборки контекста: 2026-07-17.

---

## 0. Свежий статус (что уже сделано)

- Лендинг **перепозиционирован**: Алена = менеджер проектов и операционный продюсер,
  а контент, физический продукт и AI — сильные поддерживающие направления, НЕ первое,
  что видит читатель. (Раньше было «контент-продюсер + PM».)
- Контент НЕ удаляли: он остается как отличающий козырь, но больше не стоит первым
  в hero, первой ролью-карточкой и первым блоком навыков.
- Кнопке «Написать в Telegram» **возвращен дизайн liquid-metal** (WebGL-шейдер), она
  снова функциональна (href/target/динамическая ширина), в бренд-цвете (teal, не черная).
- Добавлены реальные фото: портрет, обложки кейсов (`waves-cover`, `animi-cover`).
- Три коммита запушены в GitHub (`main`): `ecb0ec1` → `7df2bed` → `4e1b312`.
- **Незакоммиченная мелочь в рабочем дереве:** в `data/content.ts`, в кейсе agency,
  булет Euro-спецпроекта переписан с «Coca-Cola / Euro» на «М.Видео / Euro». Решить,
  коммитить ли (М.Видео — верный клиент этого спецпроекта).

Рабочая папка: `/Users/alyonaryabova/Downloads/резюме/`
GitHub: `https://github.com/ryabovaalyona-jpg/resume`

---

## 1. Что это за проект

Одностраничный (one-page) лендинг-резюме / персональная страница.

- **Человек:** Алена Морозова (публичный/латинский вариант — Alyona Frost).
- **Цель:** показать опыт как менеджера проектов и операционного продюсера, привести
  к контакту (Telegram / Email / HeadHunter / LinkedIn).
- **Позиционирование (важно, см. раздел 9):** менеджер проектов и операционный
  продюсер с опытом в физическом продукте, продакшене, контенте и AI. НЕ «senior PM»,
  НЕ «CEO/фаундер» в громком смысле. Тон — честный, взрослый, спокойный, дорогой,
  без пафоса.

---

## 2. Технологический стек

| Слой | Технология | Версия |
|---|---|---|
| Фреймворк | Next.js (App Router, Turbopack) | 16.2.6 |
| UI-библиотека | React / React DOM | ^19 |
| Стили | Tailwind CSS v4 (`@import 'tailwindcss'`, `@theme inline`, `@custom-variant`) | ^4.2.0 |
| Доп. стили | tw-animate-css | ^1.4.0 |
| PostCSS | @tailwindcss/postcss | ^4.2.0 |
| Анимация | framer-motion | ^12.42.2 |
| WebGL-шейдеры | @paper-design/shaders + @paper-design/shaders-react | 0.0.77 |
| Иконки | lucide-react | ^1.16.0 |
| Аналитика | @vercel/analytics | 1.6.1 |
| Утилиты | clsx, tailwind-merge, class-variance-authority | — |
| Язык | TypeScript | 5.7.3 |

- **Package manager: pnpm** (в репозитории `pnpm-lock.yaml`). Локально pnpm НЕ
  установлен: команды гонять через `node_modules/.bin/next` и
  `node_modules/.bin/tsc --noEmit`. `package-lock.json` — в `.gitignore`, НЕ коммитить.
- Сайт статический (`○ Static`, prerender на билде).
- `next.config.mjs`: `typescript.ignoreBuildErrors: true`, `images.unoptimized: true`.
- В `package.json` есть `pnpm.overrides.hono: 4.12.25`.

Команды:
```bash
node_modules/.bin/next dev        # dev-сервер :3000
node_modules/.bin/next build      # прод-сборка
node_modules/.bin/tsc --noEmit    # проверка типов (должна проходить чисто)
```

---

## 3. Структура папок

```
резюме/
├── CLAUDE.md                  # короткая память проекта (указывает на Второй мозг)
├── PROJECT_MEMORY.md          # этот файл — полная память для передачи
├── app/
│   ├── globals.css            # дизайн-токены + glass-классы (см. раздел 6)
│   ├── layout.tsx             # шрифты, metadata (RU), lang="ru", Analytics
│   └── page.tsx               # порядок секций страницы
├── components/
│   ├── site/                  # секции страницы (см. раздел 5)
│   │   ├── header.tsx
│   │   ├── hero.tsx
│   │   ├── about.tsx
│   │   ├── role-cards.tsx
│   │   ├── selected-work.tsx
│   │   ├── experience-timeline.tsx
│   │   ├── skills.tsx
│   │   ├── education.tsx
│   │   ├── contact.tsx
│   │   └── footer.tsx
│   └── ui/                    # переиспользуемые компоненты (см. раздел 7)
│       ├── liquid-metal-button.tsx   # WebGL-кнопка (шейдер liquidMetal)
│       ├── smoke-backdrop.tsx        # WebGL-дым/фон (шейдер GemSmoke)
│       ├── ghost-button.tsx
│       ├── glass-card.tsx
│       ├── reveal.tsx                # framer-motion reveal
│       ├── section-shell.tsx         # обертка секции (index/title/subtitle)
│       ├── button.tsx
│       └── tag.tsx
├── data/
│   ├── content.ts             # ВЕСЬ текст страницы (источник правды по копирайту)
│   └── links.ts               # все внешние ссылки
├── lib/utils.ts               # cn() helper
├── public/
│   ├── images/                # portrait, waves-cover, animi-cover, agency-abstract
│   └── (иконки, placeholder-*)
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
├── components.json            # shadcn config
├── package.json
├── pnpm-lock.yaml
└── .gitignore
```

Примечание: в корне рабочей папки лежат исходники Алены (xlsx/docx/doc/png/jpg с
матрицей Waves & Gems, шпаргалкой к собеседованию, скринами) и папка
`data/apply-agent/` — это НЕ часть сайта, в git пока не добавлены.

---

## 4. Порядок секций страницы (`app/page.tsx`)

```
Header (фикс. навигация)
 └ main
    ├ Hero               (#top)
    ├ About              (#about)       index 01
    ├ RoleCards          (#role)        index 02
    ├ SelectedWork       (#work)        index 03
    ├ ExperienceTimeline (#experience)  index 04
    ├ Skills             (#skills)      index 05
    └ Education           (#education)   index 06
 └ Contact               (#contact)     index 07
 └ Footer
```

**Навигация** (`content.ts` → `nav`) — 5 пунктов: Обо мне (#about), Что делаю (#role),
Опыт (#experience), Навыки (#skills), Контакты (#contact).
Пункт «Проекты» из навигации УБРАН (секция #work осталась, но в меню ее нет).

---

## 5. Секции — что делает каждая

- **Header** — фиксированный хедер, имя-логотип + пункты nav, CTA.
- **Hero** (`'use client'`, framer-motion) — eyebrow-плашка, крупный serif-заголовок,
  подзаголовок, две кнопки (LiquidMetalButton «Написать в Telegram» + GhostButton
  «Посмотреть опыт» → #work), портрет в glass-card (aspect 4/5) с 3 плавающими
  glass-чипами (`hero.labels`, 3 элемента). Фон — `SmokeBackdrop variant="mixed"`.
- **About** — заголовок + 4 абзаца + 5 стат-блоков (`about.stats`).
- **RoleCards** — **4** стеклянные карточки (`role.cards`), сетка `md:grid-cols-2`
  (2x2). Каждая: номер, name, text и список `bullets` (буллеты с золотой точкой).
- **SelectedWork** — 3 кейса (`work.cases`): Waves & Gems, ANIMI, Агентства.
  У waves и animi есть поле `role` (рендерится строкой `text-deep-teal` под H3).
  Waves/ANIMI: intro + metrics + did + result + cta. Agency: intro + chips + `did`
  (список проектов) + cta. Поля `snapshots` больше НЕТ (удалено вместе с рендер-блоком).
- **ExperienceTimeline** — таймлайн по годам (`experience.items`, 6 пунктов от
  Saatchi 2012 до ANIMI «сейчас»).
- **Skills** — **5** групп тегов (`skills.groups`).
- **Education** — 4 карточки (`education.cards`).
- **Contact** — заголовок + текст + кнопки: LiquidMetalButton (Telegram) и GhostButton'ы
  Email / HeadHunter / LinkedIn. Фон `SmokeBackdrop variant="gold" shape="daisy"`.
- **Footer** — имя, tagline, год.

---

## 6. Дизайн-токены и визуальный язык (`app/globals.css`)

Эстетика: **editorial**, глубокий бирюзово-зеленый + дым + стекло + приглушенное золото
на теплом айвори. Спокойно, дорого, без неона. **Дизайн/палитру/шрифты/фото/glass-card/
анимации НЕ трогаем** — это зафиксированное требование Алены.

| Токен | Значение | Смысл |
|---|---|---|
| `--background` | `#f4f0e8` | теплый айвори фон |
| `--foreground` / `--ink` | `#10211f` | основной текст |
| `--deep-teal` | `#163d3a` | глубокий бирюзовый |
| `--midnight` | `#0d2430` | почти черный сине-зеленый |
| `--blue-gray` | `#7c98a3` | сине-серый акцент |
| `--gold` | `#c6a05a` | приглушенное золото (акценты, точки, index) |
| `--pale-gold` | `#e7d2a3` | светлое золото |
| `--smoke` | `#dde2dc` | дымчатый серо-зеленый |
| `--muted` | `#6d7771` | вторичный текст |
| `--radius-card` | `28px` | скругление карточек |
| `--radius-button` | `999px` | кнопки-пилюли |

- Шрифты (`layout.tsx`): **Manrope** (sans) + **Cormorant Garamond** (serif), оба с
  subset `latin` + `cyrillic`. Serif — крупные заголовки (`font-serif`), sans — текст.
- `.glass-card` / `.glass-panel` — полупрозрачный фон + `backdrop-blur` + тонкий ring.
- `<html lang="ru">`, `colorScheme: 'light'`, `themeColor: '#f4f0e8'`.

---

## 7. UI-компоненты и анимация

- **LiquidMetalButton** (`'use client'`) — основная CTA-кнопка (Telegram). `ShaderMount`
  + `liquidMetalFragmentShader` из @paper-design/shaders. CSS-3D слои
  (`perspective` + `preserve-3d` + `translateZ`): текст/иконка сверху, база-пилюля,
  шейдер-контур, кликабельный `<button>` на самом верху (translateZ 25px, zIndex 40),
  промежуточные слои с `pointerEvents:'none'`. База — градиент `#1b3d3a → #0d2430`
  (teal, НЕ черный из референса), текст/иконка `#ede6d6`, шейдер `opacity 0.55`,
  ripple на клик. Props: `label, href, onClick, target, ariaLabel, width, viewMode`.
  Ширина в text-режиме: `w = width ?? Math.max(150, label.length * 10 + 56)`.
  Навигация в `handleClick`: `target==='_blank'` → `window.open`, иначе
  `window.location.href`.
- **SmokeBackdrop** (`'use client'`) — фоновый WebGL-дым (`GemSmoke`). Палитры
  `teal` / `gold` / `mixed`. Props: `variant`, `opacity`, `speed`, `shape` (напр.
  `daisy`), `className` (обычно radial-gradient маска). Параметры шейдера восстановлены:
  `outerGlow 0.55, innerGlow 0.9, innerDistortion 0.85, outerDistortion 0.6, offset 0,
  angle 30, size 0.85, scale 0.7`.
- **Reveal** — обертка на framer-motion: `whileInView` opacity/y, `viewport once`,
  уважает `useReducedMotion`.
- **GhostButton** — вторичная кнопка-контур (ссылка), иконка + текст.
- **GlassCard / SectionShell / Tag / button** — стеклянная карточка, обертка секции
  (index + title + subtitle), тег-пилюля, базовая кнопка.

Важно про типы: массив `work.cases` гетерогенный, компоненты используют guard'ы
`'field' in item` (`role`, `metrics`, `did`, `result`, `chips`). Если у ВСЕХ кейсов
убрать какое-то опциональное поле, TS сузит его до `{}` и рендер-блок сломается на
`.map` — так было со `snapshots`, поэтому блок удалили.

---

## 8. Модель контента (`data/content.ts` и `data/links.ts`)

Весь текст — в `data/content.ts` (объект `siteContent`). Компоненты только рендерят.
Правки копирайта делать ТОЛЬКО там.

Разделы `siteContent` (актуальные значения):
- `brand` — name «Алена Морозова», tagline «Content · Operations · AI».
- `nav` — 5 пунктов (см. раздел 4).
- `hero`:
  - eyebrow: `Projects · Operations · Content · AI`
  - title: «Веду проекты на стыке продукта, контента и операционки»
  - subtitle: про 15 лет проектов (сроки, команда, подрядчики, производство, контент,
    запуск), агентства, собственный бренд украшений, сейчас AI-проект в детском контенте.
  - primaryCta «Написать в Telegram», secondaryCta «Посмотреть опыт».
  - `labels` (3 плашки): «Проекты и операционка», «Продукт и производство», «Контент + AI».
    (NB: поле называется `labels`, не `chips`.)
- `about` — 4 `paragraphs` (я как PM/операционный продюсер → Waves & Gems → агентства +
  Kellogg’s/Любятово → ANIMI). 5 `stats`: «15 лет», «9 лет», «115 моделей»
  (label «ассортиментная матрица Waves & Gems, 1000+ единиц стока»), «50 SKU», «AI».
- `role` — title «Что я умею делать», subtitle про четыре зоны. **4 `cards` по порядку:**
  1) «Проекты и операционка», 2) «Продукт и производство» (НОВАЯ), 3) «Контент и
  коммуникации», 4) «AI на практике». У каждой name/text + 5 `bullets`.
- `work` — title «Проекты и опыт», subtitle про три опоры. 3 `cases`:
  - `waves` (Waves & Gems, 2016—2026, `role` «Сооснователь, операционный директор»,
    `image /images/waves-cover.png`, intro + 7 metrics + 5 did + result + cta).
  - `animi` (ANIMI, `role` «Автор и продюсер продукта», `image /images/animi-cover.png`,
    intro + 7 metrics + 6 did + result + cta).
  - `agency` (2012—2023, `image /images/agency-abstract.png`, intro с Kellogg’s/Любятово,
    `chips` [Kellogg’s, Coca-Cola, М.Видео, МКБ, МЕГА, SCA, Газпром], `did` — 6 проектов,
    cta). Поля `snapshots` нет.
- `experience` — title «Опыт по годам», 6 `items`: ANIMI (2026 — сейчас), Waves & Gems
  (2016—2026), Secret + проектная работа (2018—2023), 2sharp (2015—2018),
  Instinct/BBDO (2013—2015), Saatchi & Saatchi (2012).
- `skills` — title «Навыки и инструменты», **5 `groups`:** «Проекты и процессы»,
  «Продукт и производство» (НОВАЯ), «Контент и коммуникации», «AI и digital»,
  «Инструменты» (в т.ч. Notion, Trello / YouGile, Google Docs / Sheets).
- `education` — 4 `cards`: НИУ ВШЭ; Skillbox (нейросети, 190 ч); Tochka Camp
  (вайбкодинг/AI-агенты/сайты/боты/Second Brain); «YouTube и short-form content».
- `contact` — title «Можно написать мне о вакансии или проекте» + текст про работу в
  команде удаленно/гибрид.
- `footer` — name, tagline, year «© 2026».

`data/links.ts`:
```ts
telegram:  'https://t.me/alyonafrost'
instagram: 'https://instagram.com/alyonafrost'
linkedin:  'https://linkedin.com/in/alyonafrost'
hh:        '#'                                  // ← заглушка, вставить реальный HH-профиль
email:     'mailto:ryabova.alyona@gmail.com'
cv:        '/Alyona_Frost_CV.pdf'
animi:     'https://animistories.com'
waves:     'https://wavesandgems.com'
```
**TODO по данным:** `hh` = `'#'` (нужна настоящая ссылка на HeadHunter).

SEO (`app/layout.tsx`): title «Алена Морозова — менеджер проектов и операционный
продюсер»; description «Проекты, операционка, продукт, контент и AI-инструменты. Опыт в
рекламных агентствах, собственном бренде украшений и AI-проектах.»; openGraph
title/description совпадают, `images: ['/og-image.png']`.

---

## 9. Язык, голос и позиционирование (обязательные правила)

Из «Второго мозга» Алены — соблюдать строго:
- Язык текстов — **русский**.
- **НЕ использовать букву «ё»** (писать «е»).
- **НЕ использовать длинное тире (—) как знак препинания** в живом тексте: заменять
  двоеточием или запятой. Длинное тире допустимо ТОЛЬКО в диапазонах дат/годов
  («2016—2026») и как структурный разделитель в заголовках.
- Тон: честный, взрослый, спокойный, дорогой. Без маркетингового пафоса и раздутых
  титулов.

Критерии позиционирования (что проверять в копирайте):
- Алена = **менеджер проектов и операционный продюсер**. Контент, физический продукт
  и AI — сильные поддерживающие направления, но НЕ первое, что видит читатель
  (не первый в hero, не первая роль-карточка, не первый блок навыков).
- НЕ называть «senior product manager», «CEO», «фаундер стартапа». Waves & Gems —
  реальное предпринимательство с поиском и ошибками, а не «успешный экзит».
- AI подавать как рабочий слой (тексты, прототипы, ассистенты, автоматизация), не хайп.

**Стоп-лист фраз** (проверено, что их нет): раздутые титулы, «успешный экзит»,
«визионер», «ниндзя/рок-звезда», «лидер рынка» и подобный маркетинговый пафос.

---

## 10. Git / Vercel — статус и как пушить

Текущие коммиты в `main` (все запушены в origin):
- `ecb0ec1` — Initial commit: landing page with revised content and tone.
- `7df2bed` — Add portrait and project covers, revise hero title, restore liquid metal
  Telegram button.
- `4e1b312` — Reposition landing toward project/operations producer role.

Незакоммиченное в рабочем дереве: правка `data/content.ts` (agency did: «Coca-Cola /
Euro» → «М.Видео / Euro»); плюс неотслеживаемые исходники Алены и `data/apply-agent/`.

**Как пушить (важно):** в среде ассистента сломан gh credential helper и в keychain нет
GitHub-кредов, поэтому `git push` из-под ассистента падает. Пушит **Алена сама** из
своего Терминала, где токен сохранен в связке ключей:
```bash
cd /Users/alyonaryabova/Downloads/резюме
git push origin main
```
После пуша Vercel пересобирает проект; шейдерная анимация видна в проде.

Правила гигиены репозитория:
- Менеджер — **pnpm**, `pnpm-lock.yaml` в репозитории.
- `package-lock.json` — в `.gitignore`, НЕ коммитить.
- `*.tsbuildinfo`, `.next/`, `node_modules`, `.env*.local`, `.DS_Store` — в `.gitignore`.
- Коммиты создавать НОВЫЕ (не amend), не пушить force в main.

---

## 11. Открытые задачи (backlog для новой ветки)

1. Решить судьбу незакоммиченной правки agency did (М.Видео / Euro) и запушить.
2. **Реальная ссылка HeadHunter** вместо `hh: '#'` в `data/links.ts`.
3. При желании заменить `/images/agency-abstract.png` на нейтральный визуал.
4. Сверить год Saatchi с резюме (2012).
5. Финальная проверка всего копирайта на правила раздела 9 (нет «ё», нет длинных тире
   в живом тексте).

---

## 12. Связанный контекст

- Ядро «Второго мозга» Алены: `/Users/alyonaryabova/Downloads/Второй мозг/CLAUDE.md`
  (кто такая Алена, голос, карта проектов, приватность, правила общения).
- Короткая память этого проекта: `./CLAUDE.md`.
- Соседний проект ANIMI: `/Users/alyonaryabova/Downloads/Animi project/` (упоминается
  в кейсах и таймлайне как отдельное направление).
