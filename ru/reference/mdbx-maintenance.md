---
title: "Сопровождение и регрессионные тесты MDBX"
permalink: /ru/reference/mdbx-maintenance
article: false
---

# Сопровождение и регрессионные тесты MDBX

## Определите версию для записи

В манифесте Android 1.0.335 указаны MDBX3, формат MDBX-3 и схема 17. Ревизия Mdbx `97366f2` использует среду 3.0.0. Отдельно укажите источник сборки приложения. Старые версии MDBX3 могут записывать MDBX-2. Сверьте манифест и результат проверки файла.

[Android 1.0.335 · MDBX3_RUNTIME_PROVENANCE.json](https://github.com/Monica-Pass/Monica/blob/V1.0.335-26121712-02/Monica%20for%20Android/mdbx-engine/MDBX3_RUNTIME_PROVENANCE.json)

## Миграция старой базы

Начните с `inspect_vault_migration`. Вызов `open_vault` может запустить миграцию или обслуживание. Сохраните оригинал, подтверждённые изменения WAL и зашифрованные вложения. Проверьте на копиях прямое обновление MDBX-1, MDBX-1-DRAFT и MDBX-2. Откройте повторно и сверьте ID, историю, метки удаления, снимки и вложения. Прервите миграцию и проверьте оригинал. Блокируйте запись при неизвестных критических расширениях и сохраняйте неизвестные необязательные поля.

[Совместимость и миграция MDBX3](/ru/reference/mdbx-migration) · [Сохранение полей JSON без потерь](/ru/reference/mdbx-lossless)

## Изменения привязок Android

Для обычной версии и F-Droid отдельно проверьте исходники, патчи, привязки Kotlin и ABI. После загрузки проверьте `mdbxRuntimeManifest()` и `mdbxBuildCapabilityManifest()` и вызовите изменённый API. Отбрасывайте запоздавшие результаты после блокировки или смены базы. Android поддерживает Sky, Multi и Power. Для Glitter сообщите об отсутствии поддержки и сохраните исходный файл.

[Интеграция с Android и сверка версий](/ru/reference/mdbx-android) · [Проверка ABI и старых привязок UniFFI](/ru/reference/mdbx-abi)

## Регрессионные проверки в Mdbx

Команды CI движка используют Rust 1.86.0. Для затронутых платформ проверьте старые привязки, загрузку каждой ABI, запись и повторное чтение.

```sh
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test -p mdbx-storage-core --all-features --no-fail-fast
cargo test -p mdbx-ffi --no-fail-fast
cargo check -p mdbx-ffi --no-default-features
```

[Mdbx · CI](https://github.com/Monica-Pass/Mdbx/blob/97366f2e300e016d97a4965e5bc2eb9c565cdbaf/.github/workflows/ci.yml)

## Воспроизведение и восстановление

На тестовых данных проверьте конкурентное редактирование, обрыв сети и повторные запросы. Отдельно фиксируйте локальный результат, очередь и подтверждение сервера. Повтор должен применить изменение только один раз. При сбое открытия сохраните копию и журналы, отдельно проверьте резервную копию до миграции. Не перезаписывайте обновлённый файл старым клиентом.

[Диагностика, снимки и конфликты MDBX](/ru/guide/mdbx) · [Вики для разработчиков](/ru/reference/developer)
