# СВЕТ. — сервис бронирования фотостудий и света
**Тема №13** · Индивидуальная проектная работа · Рахы Рахым, IITU College

Сервис помогает выбрать фотостудию в Алматы, отфильтровать залы, выбрать дополнительное оборудование и рассчитать стоимость аренды. Проект демонстрационный: оформление заявки не отправляет персональные данные на сервер и не бронирует реальный зал.

## Ссылки
- [Figma — desktop / mobile wireframes](https://www.figma.com/design/mCuoDZusImSnoO16vWHSEB)
- [GitHub — исходный код](https://github.com/goodmir100/svet-studio-booking)
- Netlify: **[вставить ссылку после публикации]**

## Запуск
Node.js 22+, npm.
```bash
npm install
npm run dev
npm test
npm run build
npm run preview
```
Build: `dist/`; настройки Netlify уже в `netlify.toml`. node_modules, dist, env исключены из Git.

## Стек и архитектура
React 19, JSX, Vite 6, Tailwind CSS 4, PostCSS, Lightning CSS, CSS custom properties. Компоненты Header, StudioCatalog/StudioCard, Filter, Modal, EquipmentTable, BookingForm, Footer, Picture. Данные и чистые функции расчёта/валидации находятся в src/data.js; состояние выбранного зала и оборудования поднято в App.

**Tailwind вместо Bootstrap:** utility-классы позволяют подстроить сетку и responsive-композицию под собственный дизайн без переопределения готовых стилевых шаблонов Bootstrap. Bootstrap удобен для быстрой стандартизированной системы компонентов, но здесь важнее уникальная типографика, визуальные токены и гибкая сетка.

**React вместо гибридного jQuery:** React декларативно отображает UI в соответствии со state. Фильтры, доступность оборудования, синхронизация таблицы и формы, цена и ошибки не требуют ручного изменения DOM, что снижает риск рассинхронизации. jQuery полезен при поддержке legacy-сайтов и изолированных виджетов, но здесь смешивание подходов не нужно.

## PostCSS и префиксы
В Tailwind 4 официальный Vite-плагин использует Lightning CSS для оптимизации и vendor prefixes (эквивалент Autoprefixer). PostCSS конфигурация оставлена для расширения, отдельный autoprefixer не нужен. После npm run build проверьте:
```powershell
Select-String -Path dist/assets/*.css -Pattern '-webkit-|-moz-|-ms-'
```
Сборка уже содержит префиксы (в проверенной сборке: 48 совпадений -webkit- или -moz-). Не добавлять префиксы вручную.

## Responsive
- 360 px: одна колонка, раскрываемая навигация, scroll region таблицы.
- 768 px: две карточки, 2 колонки формы.
- 1280 и 1440 px: три карточки, hero 2/5+3/5, форма и итог рядом.
- picture/WebP/JPEG, srcset, hero eager, карточки lazy.
- Нативные метки, aria-invalid/describedby/live, focus-visible, dialog с Esc и focus trap/restore.

## Пять этапов
1. Архитектура + Figma/токены.
2. npm, Vite, React, Tailwind и адаптивный каркас.
3. Каталог, техника, форма и изображения.
4. Фильтры, modal, валидация и адаптивность.
5. Build, тесты, QA, публикация.

## Публикация
Создать GitHub репозиторий svet-studio-booking, затем в PowerShell из папки проекта:
```powershell
git init -b main
git add .
git commit -m "feat: implement topic 13 studio booking"
git remote add origin https://github.com/goodmir100/svet-studio-booking.git
git push -u origin main
```
В Netlify: Add new project → Import an existing project → GitHub → выбрать репозиторий. Build command npm run build, publish directory dist. После публикации добавить URL в README и Footer.

## Дополнительно
- [Figma spec](docs/figma-spec.md)
- [QA checklist](docs/qa-checklist.md)
- [Defense notes](docs/defense-notes.md)
- Фотоматериалы сгенерированы для учебного проекта, не представляют реальные помещения. 
- Ограничения: нет серверной базы, проверки занятости, подлинных контактов и оплаты; форма демонстрирует валидацию и подтверждение; внешняя публикация и полный браузерный аудит требуют доступного веб-браузера/сетевого доступа.

