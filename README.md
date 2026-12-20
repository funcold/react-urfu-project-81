# Генератор форм на TypeScript

[![hexlet-check](https://github.com/funcold/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/funcold/react-urfu-project-81/actions)
[![CI](https://github.com/funcold/react-urfu-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/funcold/react-urfu-project-81/actions/workflows/ci.yml)

Библиотека `@hexlet/code` создаёт HTML-форму из полей объекта.

## Установка и сборка

```bash
git clone https://github.com/funcold/react-urfu-project-81.git
cd react-urfu-project-81
make install
```

## Использование

```ts
import HexletCode from "@hexlet/code";

const template = { name: "rob", job: "hexlet", gender: "m" };
const form = HexletCode.formFor(template, { url: "/users" }, (f) => {
  f.input("name");
  f.input("job", { as: "textarea" });
  f.submit("Wow");
});

console.log(form);
```

## Проверки

```bash
make lint
make test-coverage
```

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
