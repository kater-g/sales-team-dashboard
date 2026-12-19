import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  ChartNoAxesCombined,
  Clock3,
  Moon,
  TrendingUp,
  Users,
  ShieldCheck,
} from "lucide-react";
import {
  months,
  growth,
  comparison,
  format as f,
  source as d,
  staffing as s,
} from "./analytics";
import Demand from "./components/Demand";
import Operations from "./components/Operations";
import Funnel from "./components/Funnel";
import Workforce from "./components/Workforce";
import Recommendation from "./components/Recommendation";
import styles from "./App.module.css";
export default function App() {
  return (
    <>
      <a className={styles.skip} href="#content">
        К содержанию
      </a>
      <div className={styles.shell}>
        <header className={styles.header}>
          <a className={styles.brand} href="#">
            <svg
              className={styles.brandMark}
              viewBox="0 0 32 36"
              aria-hidden="true"
            >
              <path
                d="M4 30V6l24 24V6"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M12 5h8M12 31h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            NovaSkill
            <span className={styles.brandDescriptor}>Аналитика продаж</span>
          </a>
          <nav aria-label="Разделы отчёта">
            <a href="#demand">Динамика</a>
            <a href="#operations">Нагрузка</a>
            <a href="#funnel">Воронка</a>
            <a href="#workforce">Команда</a>
          </nav>
          <span className={styles.periodLabel}>
            <CalendarDays size={16} aria-hidden="true" />
            Июнь — август 2026
          </span>
        </header>
        <main id="content">
          <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.heroCopy}>
              <h1 id="hero-title">
                От аутсорсинга
                <br />
                <span>к собственной команде</span>
              </h1>
              <p>
                Аналитический отчёт NovaSkill для решения о переходе от
                аутсорсинга к собственному отделу продаж.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#recommendation">
                  Показать рекомендацию
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a className={styles.textLink} href="#demand">
                  Изучить данные
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <span className={styles.heroSource}>
                CRM · Телефония · Платформа курса
                <br />
                Вымышленные данные тестового задания
              </span>
            </div>
            <aside className={styles.heroRecommendation}>
              <div className={styles.heroPanelHeading}>
                <span>
                  <ShieldCheck size={18} aria-hidden="true" />
                  Рекомендация
                </span>
                <span className={styles.pilotTag}>Начать с пилота</span>
              </div>
              <div className={styles.heroStaff}>
                <strong>{s.recommended.join("–")}</strong>
                <span>
                  менеджеров
                  <br />с операционным резервом
                </span>
              </div>
              <div className={styles.heroBase}>
                <span>
                  <Users size={16} aria-hidden="true" />
                  <b>{s.base}</b> штат при 5/2
                </span>
                <span>
                  <b>{s.shift}</b> в ежедневной смене
                </span>
              </div>
              <p>
                Собственная команда для текущего потока.
                <br />
                Подрядчик — для пиков запусков.
              </p>
              <small>
                Резерв 20–30% — аналитическое допущение.
                <br />
                Экономическое преимущество пока не доказано.
              </small>
            </aside>
            <div className={styles.kpiRow}>
              {[
                {
                  icon: TrendingUp,
                  value: `+${f(growth(months[2].warm, months[0].warm))}%`,
                  label: "Рост тёплых контактов",
                  note: "с июня по август",
                },
                {
                  icon: Moon,
                  value: `${d.eveningShare}%`,
                  label: "Вечерний поток",
                  note: "с 18:30 до 22:30",
                },
                {
                  icon: Clock3,
                  value: d.response.median,
                  label: "Первое касание",
                  note: "медиана ответа",
                },
                {
                  icon: ChartNoAxesCombined,
                  value: `×${f(comparison.ratio)}`,
                  label: "Конверсия горячих заявок",
                  note: "к тёплым · полная оплата",
                },
              ].map(({ icon: Icon, value, label, note }) => (
                <article className={styles.kpi} key={label}>
                  <h2>
                    <span className={styles.iconBox}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    {label}
                  </h2>
                  <strong>{value}</strong>
                  <span>{note}</span>
                </article>
              ))}
            </div>
          </section>
          <Demand />
          <Operations />
          <Funnel />
          <Workforce />
          <Recommendation />
        </main>
        <footer className={styles.footer}>
          <a className={styles.brand} href="#">
            <svg
              className={styles.brandMark}
              viewBox="0 0 32 36"
              aria-hidden="true"
            >
              <path
                d="M4 30V6l24 24V6"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M12 5h8M12 31h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            NovaSkill
          </a>
          <span>Учебный аналитический отчёт · 2026</span>
          <a href="#content">
            К началу
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </>
  );
}
