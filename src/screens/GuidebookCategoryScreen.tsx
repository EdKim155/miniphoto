import { AppBar } from '../components/AppBar'
import { Button } from '../components/Button'
import { useTelegram } from '../contexts/TelegramContext'
import './GuidebookCategoryScreen.css'

const mockReferenceImages = [
  { id: 1, height: 300 },
  { id: 2, height: 250 },
  { id: 3, height: 350 },
  { id: 4, height: 280 },
  { id: 5, height: 320 },
  { id: 6, height: 290 }
]

export function GuidebookCategoryScreen() {
  const { openLink } = useTelegram()

  const handleMoreExamples = () => {
    openLink('https://example.com/guidebook')
  }

  return (
    <div className="guidebook-category-screen">
      <AppBar title="Референсы" showBackButton />

      <div className="guidebook-category-content">
        <div className="guidebook-category-tips">
          <h2 className="guidebook-category-tips-title">Советы для съемки</h2>
          <ul className="guidebook-category-tips-list">
            <li>Расслабьтесь и будьте естественны</li>
            <li>Используйте разные ракурсы</li>
            <li>Не бойтесь экспериментировать</li>
            <li>Следуйте подсказкам фотографа</li>
          </ul>
        </div>

        <h3 className="guidebook-category-section-title">Примеры поз</h3>

        <div className="guidebook-category-grid">
          {mockReferenceImages.map((img) => (
            <div
              key={img.id}
              className="guidebook-category-image-card"
              style={{ height: img.height }}
            >
              <div className="guidebook-category-image-placeholder">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
                  <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="guidebook-category-actions">
          <Button onClick={handleMoreExamples} fullWidth>
            Больше примеров на сайте
          </Button>
        </div>
      </div>
    </div>
  )
}
