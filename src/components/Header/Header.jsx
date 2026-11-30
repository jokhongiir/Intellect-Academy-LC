import { useLayoutEffect, useRef } from 'react';
import logo from '../../assets/Intellect-Academy-LC-logo.png';
import './Header.css';

const navigation = ['courses', 'about', 'media', 'contact'];

const languages = [
  { code: 'uz', label: 'O‘zbekcha' },
  { code: 'ru', label: 'Русский' },
];

export function Header({ t, language, onLanguageChange }) {
  const headerRef = useRef(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const root = document.documentElement;

    function updateHeight() {
      const height = Math.ceil(header.getBoundingClientRect().height);
      root.style.setProperty('--site-header-height', `${height}px`);
    }

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(header, { box: 'border-box' });

    return () => {
      observer.disconnect();
      root.style.removeProperty('--site-header-height');
    };
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="#home">
          <img src={logo} alt="" width="48" height="48" />
          <span>
            Intellect Academy
            <small>Learning Center</small>
          </span>
        </a>

        <nav className="site-header__nav" aria-label={t.nav}>
          <ul>
            {navigation.map((item) => (
              <li key={item}>
                <a href={`#${item}`}>{t[item]}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className="site-header__languages"
          role="group"
          aria-label={language === 'ru' ? 'Язык сайта' : 'Sayt tili'}
        >
          {languages.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={label}
              aria-pressed={language === code}
              onClick={() => onLanguageChange(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}