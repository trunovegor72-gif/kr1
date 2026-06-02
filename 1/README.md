# Практическое занятие №1 — SASS

Карточка товара (кофе) с использованием SASS:
- 2+ переменные (`$primary`, `$bg`, `$text`, `$radius`)
- миксин `button($color)`
- вложенная структура селекторов (`.card { &__image, &__body, &__title ... }`)

## Запуск

Открыть `index.html` в браузере.

## Компиляция SCSS → CSS

```bash
sass card.scss card.css --no-source-map
```
