import { useNavigate } from 'react-router-dom'
import { AppBar } from '../components/AppBar'
import { Card } from '../components/Card'
import { GuidebookCategory } from '../types'
import { useTelegram } from '../contexts/TelegramContext'
import './GuidebookScreen.css'

const categories = [
  { id: GuidebookCategory.FOR_HER, title: 'Для неё', icon: '👩', description: 'Женская фотосессия' },
  { id: GuidebookCategory.FOR_HIM, title: 'Для него', icon: '👨', description: 'Мужская фотосессия' },
  { id: GuidebookCategory.COUPLE, title: 'Пара', icon: '💑', description: 'Парная съемка' },
  { id: GuidebookCategory.FRIENDS, title: 'Друзья', icon: '👥', description: 'Фото с друзьями' },
  { id: GuidebookCategory.FAMILY, title: 'Семья', icon: '👨\u200d👩\u200d👧\u200d👦', description: 'Семейная съемка' }
]

export function GuidebookScreen() {
  const navigate = useNavigate()
  const { hapticFeedback } = useTelegram()

  const handleCategoryClick = (category: GuidebookCategory) => {
    hapticFeedback('light')
    navigate(`/guidebook/${category}`)
  }

  return (
    <div className="guidebook-screen">
      <AppBar title="Гайдбук для съемки" showBackButton />

      <div className="guidebook-content">
        <p className="guidebook-intro">
          Выберите категорию, чтобы посмотреть референсы и подсказки для съемки
        </p>

        <div className="guidebook-categories">
          {categories.map((category) => (
            <Card
              key={category.id}
              clickable
              onClick={() => handleCategoryClick(category.id)}
              className="guidebook-category-card"
            >
              <div className="guidebook-category-icon">{category.icon}</div>
              <div className="guidebook-category-content">
                <h3 className="guidebook-category-title">{category.title}</h3>
                <p className="guidebook-category-description">{category.description}</p>
              </div>
              <div className="guidebook-category-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M7.5 15L12.5 10L7.5 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
