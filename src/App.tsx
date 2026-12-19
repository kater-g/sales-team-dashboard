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
import Brand from "./components/Brand";
import Demand from "./components/Demand";
import Operations from "./components/Operations";
import Funnel from "./components/Funnel";
import Workforce from "./components/Workforce";
import Recommendation from "./components/Recommendation";
import styles from "./App.module.css";
export default function App() {
  return (
    <>
      <a className={styles["skip-link"]} href="#content">
        К содержанию
      </a>
      <div className={styles["report"]}>
        <header className={styles["report-header"]}>
          <Brand showDescriptor />
          <nav
            className={styles["report-header__nav"]}
            aria-label="Разделы отчёта"
          >
            <a className={styles["report-header__link"]} href="#demand">
              Динамика
            </a>
            <a className={styles["report-header__link"]} href="#operations">
              Нагрузка
            </a>
            <a className={styles["report-header__link"]} href="#funnel">
              Воронка
            </a>
            <a className={styles["report-header__link"]} href="#workforce">
              Команда
            </a>
          </nav>
          <span className={styles["report-header__period"]}>
            <CalendarDays size={16} aria-hidden="true" />
            Июнь — август 2026
          </span>
        </header>
        <main id="content">
          <section className={styles["hero"]} aria-labelledby="hero-title">
            <div className={styles["hero__copy"]}>
              <h1 className={styles["hero__title"]} id="hero-title">
                От аутсорсинга
                <br />
                <span className={styles["hero__accent"]}>
                  к собственной команде
                </span>
              </h1>
              <p className={styles["hero__description"]}>
                Аналитический отчёт NovaSkill для решения о переходе от
                аутсорсинга к собственному отделу продаж.
              </p>
              <div className={styles["hero__actions"]}>
                <a
                  className={`${styles["button"]} ${styles["button--primary"]}`}
                  href="#recommendation"
                >
                  Показать рекомендацию
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a className={styles["text-link"]} href="#demand">
                  Изучить данные
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
              <span className={styles["hero__source"]}>
                CRM · Телефония · Платформа курса
                <br />
                Вымышленные данные тестового задания
              </span>
            </div>
            <aside className={styles["staff-summary"]}>
              <div className={styles["staff-summary__heading"]}>
                <span className={styles["staff-summary__label"]}>
                  <ShieldCheck size={18} aria-hidden="true" />
                  Рекомендация
                </span>
                <span className={styles["staff-summary__badge"]}>
                  Начать с пилота
                </span>
              </div>
              <div className={styles["staff-summary__staff"]}>
                <strong className={styles["staff-summary__value"]}>
                  {s.recommended.join("–")}
                </strong>
                <span className={styles["staff-summary__unit"]}>
                  менеджеров
                  <br />с операционным резервом
                </span>
              </div>
              <div className={styles["staff-summary__base"]}>
                <span className={styles["staff-summary__base-item"]}>
                  <Users size={16} aria-hidden="true" />
                  <b className={styles["staff-summary__base-value"]}>
                    {s.base}
                  </b>{" "}
                  штат при 5/2
                </span>
                <span className={styles["staff-summary__base-item"]}>
                  <b className={styles["staff-summary__base-value"]}>
                    {s.shift}
                  </b>{" "}
                  в ежедневной смене
                </span>
              </div>
              <p className={styles["staff-summary__description"]}>
                Собственная команда для текущего потока.
                <br />
                Подрядчик — для пиков запусков.
              </p>
              <small className={styles["staff-summary__note"]}>
                Резерв 20–30% — аналитическое допущение.
                <br />
                Экономическое преимущество пока не доказано.
              </small>
            </aside>
            <div className={styles["hero__metrics"]}>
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
                <article className={styles["metric-card"]} key={label}>
                  <h2 className={styles["metric-card__title"]}>
                    <span className={styles["icon-badge"]}>
                      <Icon
                        className={styles["metric-card__icon"]}
                        size={18}
                        aria-hidden="true"
                      />
                    </span>
                    {label}
                  </h2>
                  <strong className={styles["metric-card__value"]}>
                    {value}
                  </strong>
                  <span className={styles["metric-card__note"]}>{note}</span>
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
        <footer className={styles["report-footer"]}>
          <Brand compact />
          <span className={styles["report-footer__note"]}>
            Учебный аналитический отчёт · 2026
          </span>
          <a className={styles["report-footer__back-link"]} href="#content">
            К началу
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </>
  );
}
