export default function StylesPage() {
  return (
    <div className="section">
      <h1 style={{ marginBottom: '40px' }}>Направления искусства</h1>
      <div className="epochs">
        
        <section className="epoch-block">
          <div className="epoch-info">
            <h2>Кубизм</h2>
            <p>Эксперименты с геометрией и разложением объектов на плоскости.</p>
            <div className="epoch-artists">
              <h3>Работы в галерее:</h3>
              <ul>
                <li>Пабло Пикассо: Амбуаз</li>
                <li>Студент</li>
                <li>Портрет</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/styles/cubism/picasso-ambuas.webp" alt="Picasso Ambuas" />
              <img src="/images/styles/cubism/picasso-student.webp" alt="Picasso Student" />
              <img src="/images/styles/cubism/portrait-picasso.webp" alt="Portrait Picasso" />
            </div>
          </div>
        </section>

        <section className="epoch-block reversed">
          <div className="epoch-info">
            <h2>Сюрреализм</h2>
            <p>Мир подсознания, снов и парадоксальных визуальных образов.</p>
            <div className="epoch-artists">
              <h3>Работы в галерее:</h3>
              <ul>
                <li>Искушение святого Антония</li>
                <li>Сын человеческий</li>
                <li>Корни</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/styles/surrealism/iskushenie-sviatogo-antonio.webp" alt="Искушение Антония" />
              <img src="/images/styles/surrealism/rene-magritte-the-son-of-man.webp" alt="Сын человеческий" />
              <img src="/images/styles/surrealism/roots.webp" alt="Корни" />
            </div>
          </div>
        </section>

        <section className="epoch-block">
          <div className="epoch-info">
            <h2>Модернизм</h2>
            <p>Отказ от классических канонов в пользу новых способов самовыражения.</p>
            <div className="epoch-artists">
              <h3>Работы в галерее:</h3>
              <ul>
                <li>Завтрак в мастерской (Мане)</li>
                <li>Руанский собор (Моне)</li>
                <li>Композиция (Кандинский)</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/styles/modernism/eduar-mane-zzavtrak-v-masterskoi.webp" alt="Мане" />
              <img src="/images/styles/modernism/ruanskiy-sobor-clod-mone.webp" alt="Моне" />
              <img src="/images/styles/modernism/vasiliy-kandinskiy-kompozicia.webp" alt="Кандинский" />
            </div>
          </div>
        </section>

        <section className="epoch-block reversed">
          <div className="epoch-info">
            <h2>Концептуализм</h2>
            <p>Искусство, где идея и смысл важнее внешней формы исполнения.</p>
            <div className="epoch-artists">
              <h3>Работы в галерее:</h3>
              <ul>
                <li>Один и три стула (Кошут)</li>
                <li>Private Language</li>
                <li>L.H.O.O.Q. (Дюшан)</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/styles/conceptualism/joseph-koshut-odin-i-tri-stula.webp" alt="Кошут" />
              <img src="/images/styles/conceptualism/joseph-loshut-private-language.webp" alt="Private Language" />
              <img src="/images/styles/conceptualism/marsel-dushan-l.h.o.o.q.webp" alt="Дюшан" />
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}