import logo from '../../assets/Intellect-Academy-LC-logo.png';
import './Footer.css';

const navigation = ['courses', 'about', 'media'];

export function Footer({ t, contacts = [] }) {
  const activeContacts = contacts.filter(({ href }) => Boolean(href));

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__grid">
          <div>
            <a className="site-footer__brand" href="#home">
              <img src={logo} alt="" width="48" height="48" />
              <span>
                Intellect Academy
                <small>Learning Center</small>
              </span>
            </a>
            <p className="site-footer__description">{t.footerText}</p>
          </div>

          <nav className="site-footer__column" aria-label={t.nav}>
            <h2>{t.nav}</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item}>
                  <a href={`#${item}`}>{t[item]}</a>
                </li>
              ))}
            </ul>
          </nav>

          {activeContacts.length > 0 && (
            <div className="site-footer__column">
              <h2>{t.contact}</h2>
              <ul>
                {activeContacts.map(({ label, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noopener noreferrer' : undefined}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <p className="site-footer__copyright">
          © {new Date().getFullYear()} Intellect Academy Learning Center
        </p>
      </div>
    </footer>
  );
}