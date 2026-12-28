# Защита проекта — 3–5 минут
**0:00–0:40** Проблема: аренда зала и техники разрознена. СВЕТ объединяет подбор зала, оборудование и предварительный расчёт.
**0:40–1:20** Архитектура: React + Vite + Tailwind; App хранит общие hall и selected, компоненты получают props. Данные в data.js.
**1:20–2:10** Демонстрация: фильтровать зал по свету и бюджету, открыть карточку, Esc, выбрать зал, добавить оборудование. Показать мгновенный итог.
**2:10–3:00** Мобильный экран 360px, меню, scroll таблицы. Невалидная заявка, inline errors, заполнение, loading и confirmation.
**3:00–3:40** Picture srcset, WebP/JPEG, lazy loading, eager hero. CSS minification/vendor prefixes. Figma и QA, 4 unit tests.
**3:40–4:10** GitHub, Netlify, ограничения: демо без сервера, можно добавить API и календарь занятости.
## Частые вопросы
- Почему React? Shared state и декларативный UI, синхронизация table/form без ручного DOM.
- Почему Tailwind? Своя сетка и адаптивные utility-классы; Bootstrap менее гибок для данного дизайна.
- Как цена рассчитывается? (тариф зала + сумма доступных выбранных позиций) × часы.
- Как работает проверка? Чистая validateBooking, ошибки по именам полей, фокус на первой ошибке, aria-invalid/describedby.
- Как работает modal? HTML dialog showModal, focus trap, onCancel, восстановление фокуса.
- Почему node_modules не в Git? Автоматически воспроизводится npm install, .gitignore.
- Как deploy? Netlify читает netlify.toml, npm run build → dist.

