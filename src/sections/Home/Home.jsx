import logo from '../../assets/Intellect-Academy-LC-logo.png';
import './Home.css';

const images = import.meta.glob('../assets/hero.webp', {
  eager: true,
  import: 'default',
});

const heroImage = images['../assets/hero.webp'];

const copy = {
  uz: {
    title: 'Bugungi bilim.',
    accent: 'Ertangi imkoniyat.',
    description:
      'Matematika, dasturlash va xorijiy tillar. Intellect Academy’da o‘zingizga yoki farzandingizga mos kursni tanlang.',
    courses: 'Kurslarni ko‘rish',
    about: 'Akademiya haqida',
  },
  ru: {
    title: 'Знания сегодня.',
    accent: 'Возможности завтра.',
    description:
      'Математика, программирование и иностранные языки. Выберите курс в Intellect Academy для себя или своего ребёнка.',
    courses: 'Смотреть курсы',
    about: 'Об академии',
  },
};

export function Home({
  language = 'uz',
  coursesHref = '#courses',
  aboutHref = '#about',
}) {
  const t = copy[language] ?? copy.uz;

  return (
    <main id="home" className="ia-home">
      <section className="ia-home__hero" aria-labelledby="ia-home-title">
        <div className="ia-home__container">
          <div className="ia-home__content">
            <p className="ia-home__label">Intellect Academy Learning Center</p>

            <h1 id="ia-home-title">
              {t.title}
              <span>{t.accent}</span>
            </h1>

            <p className="ia-home__description">{t.description}</p>

            <div className="ia-home__actions">
              <a className="ia-home__button ia-home__button--primary" href={coursesHref}>
                {t.courses}
              </a>
              <a className="ia-home__button ia-home__button--secondary" href={aboutHref}>
                {t.about}
              </a>
            </div>
          </div>

          <div className="ia-home__art">
            <div className="ia-home__frame">
              {heroImage ? (
                <img
                  className="ia-home__photo"
                  src={heroImage}
                  alt=""
                  fetchPriority="high"
                />
              ) : (
                <img className="ia-home__logo" src={logo} alt="" width="192" height="192" />
              )}
            </div>

            {heroImage && (
              <div className="ia-home__seal">
                <img src={logo} alt="" width="56" height="56" />
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}