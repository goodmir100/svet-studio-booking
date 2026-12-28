# СВЕТ — Figma / тема №13
[Figma](https://www.figma.com/design/mCuoDZusImSnoO16vWHSEB)
## Структура
Header → Hero (призыв к каталогу) → каталог + 4 фильтра → таблица света → форма и итог → Footer.
## Artboards
- Desktop 1440 / 1280: контейнер max 1320 px, поля 24–60 px, hero 2/5 + 3/5, карточки 3 колонки, форма 2/3 + 1/3.
- Tablet 768: 2 карточки, фильтры 2×2, форма 2 колонки, таблица scroll.
- Mobile 360: 16 px поля, hero в колонку, карточки 1 колонка, фильтры 2×2, форма в одну колонку, таблица внутри scroll region, меню раскрывается.
## Токены
Фон #F6F3EE, текст #24241F, muted #625E56, accent #D7FC51, border #D5D0C7, error #A52525, success #274100.
Arial/Helvetica; body 1rem, small .75–.875rem, h1 clamp(3rem,6vw,6.6rem), h2 clamp(2rem,4.2vw,4.2rem). Шаг сетки 4px, базовый 8/16/24/32. Radius 8px, без тяжёлых теней. Focus: 3px #476307 с offset 3px.
## Состояния
Default — тёмная кнопка; hover — #44443B; focus-visible — контур; active — смена состояния gear; disabled — opacity и запрет ввода; error — красный текст+рамка+aria-invalid; success — зелёный блок и статус. Modal: Esc, trap, restore. Фото — адаптивное picture.

