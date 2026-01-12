export default function EpochsPage() {
  return (
    <div className="section">
      <h1 style={{ marginBottom: '40px' }}>Эпохи искусства</h1>
      <div className="epochs">
        
        <section className="epoch-block">
          <div className="epoch-info">
            <h2>Античность</h2>
            <p>Великое наследие Древней Греции и Рима, воспевающее гармонию тела и духа.</p>
            <div className="epoch-artists">
              <h3>Примеры работ:</h3>
              <ul>
                <li>Персей и Медуза</li>
                <li>Рождение Венеры</li>
                <li>Юдифь и Олоферн</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/antique/persei-meduza.webp" alt="Персей и Медуза" />
              <img src="/images/antique/rojdenie-veneri.webp" alt="Рождение Венеры" />
              <img src="/images/antique/yudili-i-olofern.webp" alt="Юдифь и Олоферн" />
            </div>
          </div>
        </section>

        <section className="epoch-block reversed">
          <div className="epoch-info">
            <h2>Средневековье</h2>
            <p>Эпоха духовности и символизма, выраженная в иконописи и храмовом искусстве.</p>
            <div className="epoch-artists">
              <h3>Шедевры:</h3>
              <ul>
                <li>Христос Милосердный</li>
                <li>Дуччо</li>
                <li>Фрески Земенского монастыря</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/medieval/Christ-of-Mercy.webp" alt="Христос" />
              <img src="/images/medieval/ducho.webp" alt="Дуччо" />
              <img src="/images/medieval/Zemen-Monastery-frescoes.webp" alt="Земенский монастырь" />
            </div>
          </div>
        </section>

        <section className="epoch-block">
          <div className="epoch-info">
            <h2>Барокко</h2>
            <p>Драматизм, динамика и невероятная эмоциональность великих мастеров XVII века.</p>
            <div className="epoch-artists">
              <h3>Картины:</h3>
              <ul>
                <li>Спящий Силен (Рубенс)</li>
                <li>Христос в терновом венце</li>
                <li>Лютнист (Караваджо)</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/barocco/19125_Peter_Paul_Rubens_-_Sleeping_Silenus1.width-1290.webp" alt="Рубенс" />
              <img src="/images/barocco/christ-mocked.webp" alt="Христос" />
              <img src="/images/barocco/liutnist.webp" alt="Лютнист" />
            </div>
          </div>
        </section>

        <section className="epoch-block reversed">
          <div className="epoch-info">
            <h2>Классицизм</h2>
            <p>Строгость форм, верность канонам и стремление к идеалу античности.</p>
            <div className="epoch-artists">
              <h3>Примеры:</h3>
              <ul>
                <li>Канова</li>
                <li>Наполеон</li>
                <li>Смерть Сократа</li>
              </ul>
            </div>
          </div>
          <div className="epoch-gallery">
            <div className="gallery-track">
              <img src="/images/classicism/canova.webp" alt="Канова" />
              <img src="/images/classicism/napoleon.webp" alt="Наполеон" />
              <img src="/images/classicism/Живопись_Жак-Луи-Давид_Смерть-Сократа-1787.webp" alt="Смерть Сократа" />
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}