import { useTranslation, LANGUAGES } from "../i18n";

/**
 * LanguageSwitcher — drop-in component for the navbar.
 *
 * Usage:
 *   import LanguageSwitcher from "./components/LanguageSwitcher";
 *   <LanguageSwitcher />
 */
export default function LanguageSwitcher() {
  const { lang, setLang } = useTranslation();

  return (
    <div className="lang-switcher">
      {LANGUAGES.map(({ code, label, name }) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          className={`lang-btn ${lang === code ? "active" : ""}`}
          aria-label={`Switch to ${name}`}
          title={name}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/*
  Add these styles to your global CSS or component CSS module:

  .lang-switcher {
    display: flex;
    gap: 4px;
    align-items: center;
  }

  .lang-btn {
    background: none;
    border: 1px solid transparent;
    border-radius: 6px;
    padding: 4px 10px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    color: inherit;
    transition: all 0.15s ease;
  }

  .lang-btn:hover {
    border-color: currentColor;
    opacity: 0.8;
  }

  .lang-btn.active {
    border-color: currentColor;
    opacity: 1;
    font-weight: 700;
  }
*/
