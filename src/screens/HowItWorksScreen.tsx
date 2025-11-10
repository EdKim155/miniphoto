import { useNavigate } from 'react-router-dom'
import { AppBar } from '../components/AppBar'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { useTelegram } from '../contexts/TelegramContext'
import './HowItWorksScreen.css'

export function HowItWorksScreen() {
  const navigate = useNavigate()
  const { hapticFeedback } = useTelegram()

  const handleBooking = () => {
    hapticFeedback('medium')
    navigate('/booking')
  }

  return (
    <div className="how-it-works-screen">
      <AppBar title="Как это работает?" showBackButton />

      <div className="how-it-works-content">
        <p className="how-it-works-intro">
          Процесс работы с нашей студией максимально прост и удобен.
          Следуйте этим простым шагам:
        </p>

        <div className="how-it-works-steps">
          <Card className="how-it-works-step">
            <div className="how-it-works-step-number">1</div>
            <h3 className="how-it-works-step-title">Запись на съемку</h3>
            <p className="how-it-works-step-description">
              Выберите удобное время и дату через наш сайт. Вы получите
              подтверждение бронирования в Telegram.
            </p>
          </Card>

          <Card className="how-it-works-step">
            <div className="how-it-works-step-number">2</div>
            <h3 className="how-it-works-step-title">Приходите в студию</h3>
            <p className="how-it-works-step-description">
              Приходите к назначенному времени. Адрес и маршрут вы найдете
              в разделе "Мои записи".
            </p>
          </Card>

          <Card className="how-it-works-step">
            <div className="how-it-works-step-number">3</div>
            <h3 className="how-it-works-step-title">Получайте фото в реальном времени</h3>
            <p className="how-it-works-step-description">
              Во время съемки фотографии автоматически появляются в разделе
              "Мои съемки". Вы можете просматривать их прямо в процессе!
            </p>
          </Card>

          <Card className="how-it-works-step">
            <div className="how-it-works-step-number">4</div>
            <h3 className="how-it-works-step-title">Наслаждайтесь результатом</h3>
            <p className="how-it-works-step-description">
              После съемки все фото остаются доступны в приложении. Вы можете
              скачать их или поделиться с друзьями.
            </p>
          </Card>
        </div>

        <div className="how-it-works-actions">
          <Button onClick={handleBooking} fullWidth size="large">
            Записаться на съемку
          </Button>
        </div>
      </div>
    </div>
  )
}
