# 03: Деплой на GitHub Pages

**What to build:** После пуша в main сайт сам публикуется через GitHub Actions. Нужен репозиторий на GitHub: его создаёт автор.

**Blocked by:** 02; репозиторий на GitHub (создаёт автор)

**Status:** ready-for-agent

- [ ] Пуш в main запускает сборку и деплой
- [ ] Сайт открывается по ссылке GitHub Pages, стили и скрипты загружаются (учтён базовый путь)

## Comments

Workflow и базовый путь сделаны в коммите ee50401. Репозиторий: https://github.com/Filimon4/foksford-personal-portfolio

Осталось:

- убрать учебные .docx и .pdf из истории (коммит `init`) до первого пуша: репозиторий публичный;
- автору включить Settings → Pages → Source: GitHub Actions;
- запушить main и проверить сайт по ссылке.
