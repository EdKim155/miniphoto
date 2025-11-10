# MiniPhoto - Telegram Mini App для фотостудии

Современное Telegram Mini App для фотостудии с функциями просмотра фотографий в реальном времени, управления бронированиями и панелями для администраторов.

## 🎯 Основные возможности

### Для клиентов:
- 📸 **Просмотр Live-галереи** - фотографии в реальном времени во время съемки (Pinterest-style layout)
- 📅 **Управление записями** - просмотр и управление бронированиями
- ℹ️ **Информация о студии** - подробная информация о студии и услугах
- 📖 **Гайдбук для съемки** - референсы и советы по позам
- 💬 **Обратная связь** - прямая связь с администратором

### Для администраторов:
- 📊 **Админ-панель** - просмотр ближайших съемок
- 📱 **Управление клиентами** - быстрый доступ к чатам с клиентами
- 📈 **Статистика** - активные съемки и загрузка студии

### Для директоров:
- 📊 **Панель аналитики** - детальная статистика работы студии
- 💰 **Финансовая информация** - доход и конверсия
- 📧 **Рассылки** (в разработке) - массовые уведомления клиентам

## 🏗️ Технологический стек

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Telegram Integration**: @twa-dev/sdk
- **Styling**: Custom CSS (Telegram + Pinterest + Apple design)

## 📋 Требования

- Node.js >= 16
- npm или yarn
- Telegram аккаунт для тестирования

## 🚀 Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

Приложение откроется на `http://localhost:3000`

### 3. Сборка для продакшена

```bash
npm run build
```

Собранные файлы будут в папке `dist/`

### 4. Превью продакшен сборки

```bash
npm run preview
```

## 🔧 Структура проекта

```
miniphoto/
├── src/
│   ├── components/          # Переиспользуемые UI компоненты
│   │   ├── AppBar.tsx       # Верхняя панель навигации
│   │   ├── Button.tsx       # Кнопки (primary, secondary, text)
│   │   ├── Card.tsx         # Карточки контента
│   │   ├── EmptyState.tsx   # Пустые состояния
│   │   ├── LoadingScreen.tsx
│   │   ├── SectionCard.tsx  # Карточки разделов
│   │   └── Skeleton.tsx     # Скелетон-загрузчики
│   │
│   ├── contexts/            # React контексты
│   │   ├── AuthContext.tsx  # Авторизация и роли
│   │   └── TelegramContext.tsx  # Telegram WebApp API
│   │
│   ├── screens/             # Экраны приложения
│   │   ├── HomeScreen.tsx   # Главный экран
│   │   ├── PhoneVerificationScreen.tsx
│   │   ├── AboutStudioScreen.tsx
│   │   ├── HowItWorksScreen.tsx
│   │   ├── BookingScreen.tsx
│   │   ├── MyBookingsScreen.tsx
│   │   ├── BookingDetailScreen.tsx
│   │   ├── LiveGalleryScreen.tsx  # Live-галерея (Pinterest)
│   │   ├── GuidebookScreen.tsx
│   │   ├── GuidebookCategoryScreen.tsx
│   │   ├── FeedbackScreen.tsx
│   │   ├── AdminPanelScreen.tsx
│   │   └── DirectorPanelScreen.tsx
│   │
│   ├── routes/
│   │   └── AppRouter.tsx    # Роутинг приложения
│   │
│   ├── types/
│   │   └── index.ts         # TypeScript типы и интерфейсы
│   │
│   ├── App.tsx              # Корневой компонент
│   ├── main.tsx             # Точка входа
│   └── index.css            # Глобальные стили
│
├── public/                  # Статические файлы
├── index.html               # HTML шаблон
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Дизайн-система

Приложение использует комбинацию дизайн-принципов:
- **Telegram** - минимализм и нативность
- **Pinterest** - фото-ленты и grid layouts
- **Apple** - типографика и плавные анимации

### Цветовая палитра

```css
--color-primary: #229ED9        /* Telegram синий */
--color-background: #FFFFFF     /* Основной фон */
--color-background-secondary: #F5F7FA  /* Вторичный фон */
--color-text-primary: #161616   /* Основной текст */
--color-text-secondary: #6E7A8A /* Вторичный текст */
```

### Компоненты

- Кнопки: pill-shaped с 3 вариантами (primary, secondary, text)
- Карточки: border-radius 16-20px с мягкими тенями
- Skeleton loaders: анимированные заглушки при загрузке
- Empty states: понятные пустые состояния с call-to-action

## 👥 Роли пользователей

### Клиент (client)
- Базовый функционал
- Просмотр записей
- Live-галерея своих фотографий
- Информационные разделы

### Администратор (admin)
- Всё что у клиента +
- Админ-панель
- Просмотр всех съемок
- Управление расписанием (в разработке)

### Директор (director)
- Всё что у администратора +
- Панель директора
- Аналитика и статистика
- Рассылки (в разработке)

## 🔐 Авторизация

Приложение использует Telegram WebApp SDK для авторизации:

1. При запуске получает `initData` от Telegram
2. Проверяет наличие пользователя в системе
3. Если нужно - запрашивает номер телефона
4. Определяет роль пользователя (client/admin/director)

**Примечание**: В текущей версии используются mock-данные. Для production необходимо интегрировать с backend API.

## 📸 Live-галерея

Ключевая функция приложения - просмотр фотографий в реальном времени:

### Технические детали:
- **Layout**: Pinterest-style masonry grid (CSS columns)
- **Updates**: WebSocket или polling (требует backend)
- **Animations**: Fade-in эффекты для новых фото
- **Viewer**: Полноэкранный просмотр с возможностью свайпа

### Требования к backend:
```typescript
// GET /api/sessions/{sessionId}/photos
{
  "photos": [
    {
      "id": "string",
      "url": "string",
      "thumbnailUrl": "string",
      "width": number,
      "height": number,
      "createdAt": "ISO8601"
    }
  ],
  "status": "active" | "completed"
}
```

## 🔌 Интеграция с Telegram

### Настройка Telegram Bot

1. Создайте бота через [@BotFather](https://t.me/botfather)
2. Получите токен бота
3. Настройте Mini App:
   ```
   /newapp
   /setapplink - укажите URL вашего приложения
   ```

### Локальное тестирование

Для тестирования локально используйте:
- [ngrok](https://ngrok.com/) для публичного URL
- Telegram Desktop для отладки

```bash
# В отдельном терминале
ngrok http 3000

# Используйте полученный URL в настройках бота
```

## 🚧 В разработке

- [ ] Backend API интеграция
- [ ] Реальный WebSocket для live-фотографий
- [ ] Загрузка настоящих фотографий
- [ ] Inline-бронирование (сейчас через внешнюю ссылку)
- [ ] Система рассылок для директора
- [ ] Расширенная аналитика
- [ ] Push-уведомления
- [ ] Dark mode

## 📝 API Endpoints (для backend разработчиков)

### Требуемые endpoints:

```
POST   /api/auth/verify          # Верификация initData от Telegram
GET    /api/user/profile          # Получение профиля пользователя
GET    /api/bookings              # Список бронирований пользователя
GET    /api/bookings/:id          # Детали бронирования
GET    /api/sessions/:id/photos   # Фотографии сессии
WS     /api/sessions/:id/live     # WebSocket для live-фотографий
GET    /api/admin/shootings       # Список съемок (для админа)
GET    /api/director/analytics    # Аналитика (для директора)
```

## 🤝 Вклад в проект

Проект находится в активной разработке. Contributions приветствуются!

## 📄 Лицензия

MIT

## 📧 Контакты

По вопросам интеграции и доработки обращайтесь:
- Telegram: [@yourusername]
- Email: info@example.com

---

**Made with ❤️ for photographers**
