export default function ArtistsPage() {
  return (
    <div className="section">
      <h1 style={{ marginBottom: '40px' }}>Великие художники</h1>
      <div className="artists">
        
        <section className="artist-block">
          <div className="artist-photo">
            <img src="/images/artists/leonardo-da-vinchi.webp" alt="Леонардо да Винчи" />
          </div>
          <div className="artist-info">
            <h2>Леонардо да Винчи</h2>
            <p>Универсальный гений Ренессанса, воплотивший в своих работах идеалы красоты и научного познания мира.</p>
            <div className="artist-works">
              <h3>Работы:</h3>
              <ul>
                <li>Мона Лиза</li>
                <li>Тайная вечеря</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="artist-block">
          <div className="artist-photo">
            <img src="/images/artists/rafael-santi.webp" alt="Рафаэль Санти" />
          </div>
          <div className="artist-info">
            <h2>Рафаэль Санти</h2>
            <p>Мастер, чьи работы стали высшим воплощением гармонии и ясности эпохи Высокого Возрождения.</p>
            <div className="artist-works">
              <h3>Работы:</h3>
              <ul>
                <li>Сикстинская Мадонна</li>
                <li>Афинская школа</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="artist-block">
          <div className="artist-photo">
            <img src="/images/artists/miguel-angel.webp" alt="Микеланджело Буонарроти" />
          </div>
          <div className="artist-info">
            <h2>Микеланджело Буонарроти</h2>
            <p>Скульптор, художник и архитектор, чья мощная энергия определила облик европейского искусства.</p>
            <div className="artist-works">
              <h3>Работы:</h3>
              <ul>
                <li>Давид</li>
                <li>Сотворение Адама</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="artist-block">
          <div className="artist-photo">
            <img src="/images/artists/caravaggio.webp" alt="Караваджо" />
          </div>
          <div className="artist-info">
            <h2>Караваджо</h2>
            <p>Революционер в живописи, создавший драматический стиль с использованием резких контрастов света и тени.</p>
            <div className="artist-works">
              <h3>Работы:</h3>
              <ul>
                <li>Лютнист</li>
                <li>Призвание апостола Матфея</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="artist-block">
          <div className="artist-photo">
            <img src="/images/artists/Claude_Monet.webp" alt="Клод Моне" />
          </div>
          <div className="artist-info">
            <h2>Клод Моне</h2>
            <p>Основоположник импрессионизма, неустанно фиксировавший мимолетные изменения света и атмосферы.</p>
            <div className="artist-works">
              <h3>Работы:</h3>
              <ul>
                <li>Впечатление. Восход солнца</li>
                <li>Руанский собор</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="artist-block">
          <div className="artist-photo">
            <img src="/images/artists/Pablo_picasso.webp" alt="Пабло Пикассо" />
          </div>
          <div className="artist-info">
            <h2>Пабло Пикассо</h2>
            <p>Величайший новатор XX века, разрушивший традиционные формы и создавший кубизм.</p>
            <div className="artist-works">
              <h3>Работы:</h3>
              <ul>
                <li>Герника</li>
                <li>Авиньонские девицы</li>
              </ul>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}