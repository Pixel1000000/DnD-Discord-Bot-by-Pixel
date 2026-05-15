# DnD Discord Bot by Pixel

Discord-бот для Dungeons & Dragons на Node.js и discord.js. Сейчас бот работает со slash-командами и умеет отвечать на ping, а также бросать кубы в формате `XdY`, включая модификаторы, преимущество и помеху.

## Возможности

- `/ping` — проверка, что бот отвечает.
- `/roll dice:<формула>` — обычный бросок кубов.
- `/roll dice:<формула> mode:advantage` — бросок с преимуществом: бот бросает формулу дважды и выбирает больший итог.
- `/roll dice:<формула> mode:disadvantage` — бросок с помехой: бот бросает формулу дважды и выбирает меньший итог.

Примеры формул:

- `1d20`
- `1d20+5`
- `2d6+3`
- `4d8-1`

Ограничения формулы:

- количество кубов: от `1` до `100`;
- количество граней: от `2` до `1000`;
- модификатор: необязательный, например `+5` или `-1`.

## Требования

- Node.js 18 или новее.
- npm.
- Discord-приложение с ботом в Discord Developer Portal.
- Токен бота, Client ID и Guild ID сервера для регистрации slash-команд.

Зависимости проекта:

- `discord.js` — работа с Discord API;
- `dotenv` — загрузка переменных окружения из `.env`.

## Установка

1. Склонируйте репозиторий:

   ```bash
   git clone https://github.com/Pixel1000000/DnD-Discord-Bot-by-Pixel.git
   cd DnD-Discord-Bot-by-Pixel
   ```

2. Установите зависимости:

   ```bash
   npm install
   ```

3. Создайте файл `.env` в корне проекта:

   ```env
   DISCORD_TOKEN=your_bot_token_here
   CLIENT_ID=your_application_client_id_here
   GUILD_ID=your_discord_server_id_here
   ```

   Где:

   - `DISCORD_TOKEN` — токен бота из Discord Developer Portal.
   - `CLIENT_ID` — Application ID вашего Discord-приложения.
   - `GUILD_ID` — ID сервера, куда нужно зарегистрировать slash-команды.

## Настройка Discord-бота

1. Откройте Discord Developer Portal.
2. Создайте приложение или выберите существующее.
3. В разделе `Bot` создайте бота и скопируйте token в `DISCORD_TOKEN`.
4. В разделе `General Information` скопируйте `Application ID` в `CLIENT_ID`.
5. Включите Developer Mode в Discord и скопируйте ID нужного сервера в `GUILD_ID`.
6. Пригласите бота на сервер через OAuth2 URL Generator:
   - Scopes: `bot`, `applications.commands`;
   - Bot Permissions: достаточно базовых прав для отправки сообщений.

## Запуск

Сначала зарегистрируйте slash-команды на сервере:

```bash
npm run deploy
```

После успешной регистрации запустите бота:

```bash
npm start
```

Если запуск прошел успешно, в консоли появится сообщение:

```text
Bot logged in as <bot-name>
```

## Скрипты

- `npm run deploy` — регистрирует slash-команды на сервере из `GUILD_ID`.
- `npm start` — запускает Discord-бота.
- `npm test` — тесты пока не настроены.

## Структура проекта

```text
src/
  commands/
    ping.js
    roll.js
  deploy-commands.js
  index.js
```

- `src/index.js` — основной файл запуска бота.
- `src/deploy-commands.js` — регистрация slash-команд в Discord.
- `src/commands/` — отдельные файлы команд.

## Добавление новой команды

Создайте новый `.js` файл в `src/commands/`. Каждый файл команды должен экспортировать объект с `data` и `execute`:

```js
const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("example")
    .setDescription("Example command"),

  async execute(interaction) {
    await interaction.reply("Hello!");
  }
};
```

После добавления или изменения slash-команд выполните:

```bash
npm run deploy
```

## Безопасность

Не публикуйте `.env` и не передавайте `DISCORD_TOKEN` другим людям. Файл `.env` уже должен игнорироваться Git через `.gitignore`.
