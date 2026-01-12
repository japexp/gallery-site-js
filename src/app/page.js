export default function Home() {
  return (
    <>
      <section className="section hero">
        <div className="hero-content">
          <h1>Онлайн Галерея: искусство сквозь эпохи и стили</h1>
          <p>
            Погружение в мировое искусство: от Ренессанса до Модернизма. Откройте ключевые 
            направления, познакомьтесь с художниками и исследуйте коллекции ведущих галерей мира.
          </p>
          <div className="hero-buttons cta">
            <a href="/styles" className="btn">Изучить направления</a>
            <a href="/epochs" className="btn">Перейти к эпохам</a>
          </div>
        </div>
        <div className="hero-media">
          <img src="/images/main.png" alt="Главное изображение" />
        </div>
      </section>

      <section className="section">
        <h2>Мировые художественные галереи</h2>
        <p className="muted" style={{ marginBottom: '24px' }}>
          Исследуйте фонды величайших хранилищ искусства, чьи коллекции легли в основу нашего проекта.
        </p>
        
        <div className="gallery-list">
          <div className="gallery-item">
            <img src="/images/tate-britain.png" alt="Tate Britain" />
            <div className="gallery-info">
              <h4>Tate Britain (Лондон)</h4>
              <p className="muted">Крупнейшая коллекция британского искусства от 1500-х до наших дней.</p>
            </div>
            <time className="muted">1824</time>
          </div>

          <div className="gallery-item">
            <img src="/images/luvr.png" alt="Лувр" />
            <div className="gallery-info">
              <h4>Лувр (Париж)</h4>
              <p className="muted">Мировая сокровищница: от Древнего Востока до эпохи Наполеона.</p>
            </div>
            <time className="muted">1793</time>
          </div>

          <div className="gallery-item">
            <img src="/images/moma.png" alt="MoMA" />
            <div className="gallery-info">
              <h4>MoMA (Нью-Йорк)</h4>
              <p className="muted">Один из важнейших музеев современного искусства в мире.</p>
            </div>
            <time className="muted">1937</time>
          </div>
        </div>
      </section>

      <section className="section">
        <h3>Контакты</h3>
        <p className="muted">Связаться с нами: gallery@example.com</p>
      </section>
    </>
  );
}