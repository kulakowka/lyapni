# Первая выкладка

Делается один раз с компьютера, где выполнен `firebase login`.

1. Скачать репозиторий и создать сайт в Firebase:

   ```bash
   git clone https://github.com/kulakowka/lyapni && cd lyapni
   firebase hosting:sites:create lyapni-ak --project antonkulakov
   ```

   Если имя `lyapni-ak` занято, возьми другое и впиши его в `firebase.json` и закоммить.

2. Положить ключ в секреты GitHub. Команда сама создаст ключ и загрузит его, на диске он не останется:

   ```bash
   firebase init hosting:github --project antonkulakov
   ```

   Ответы на вопросы: репозиторий `kulakowka/lyapni`, сборку и автоматическую выкладку не настраивать, существующие файлы не перезаписывать. Всё это в репозитории уже есть. Лишнее, что команда создаст рядом, убрать:

   ```bash
   git restore . && git clean -fd .github
   ```

3. Запустить выкладку:

   ```bash
   gh workflow run firebase-hosting-merge.yml
   ```

   Или кнопкой: GitHub → Actions → Deploy to Firebase Hosting on merge → Run workflow. Через пару минут сайт откроется на https://lyapni-ak.web.app.

4. Привязать поддомен: консоль Firebase → Hosting → `lyapni-ak` → Add custom domain → `lyapni.antonkulakov.com`. Firebase покажет запись DNS, её добавить там же, где запись для `english`.

Дальше сайт обновляется сам после каждого пуша в `main`.
