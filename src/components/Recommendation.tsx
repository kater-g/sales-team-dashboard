import { ArrowUpRight, Flag, Target } from "lucide-react";
import { staffing as s } from "../analytics";
import styles from "../App.module.css";
export default function Recommendation() {
  return (
    <section
      id="recommendation"
      className={styles["report-section"]}
      aria-labelledby="recommendation-title"
    >
      <div className={styles["recommendation"]}>
        <div className={styles["recommendation__intro"]}>
          <span className={styles["recommendation__icon"]}>
            <Flag size={24} aria-hidden="true" />
          </span>
          <h2
            className={styles["recommendation__title"]}
            id="recommendation-title"
          >
            Собственная команда.
            <br />
            Начать с пилота.
          </h2>
          <p className={styles["recommendation__description"]}>
            Базовый штат — {s.base} менеджеров при 5/2. Ориентир с операционным
            резервом — {s.recommended.join("–")}. Усильте вечерние смены и
            ускорьте обработку горячих заявок, сохранив подрядчика на пики.
          </p>
          <a
            href="#workforce"
            className={`${styles["button--light"]} ${styles["button"]}`}
          >
            Вернуться к расчёту
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <ol className={styles["transition-plan"]}>
          {[
            "Организовать пилот собственной команды",
            "Усилить смены с 18:30 до 22:30",
            "Приоритизировать горячие заявки",
            "Сохранить подрядчика на пики запусков",
            "Сравнить пилот с текущей моделью",
          ].map((step, index) => (
            <li className={styles["transition-plan__step"]} key={step}>
              <span
                className={styles["transition-plan__number"]}
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <div className={styles["pilot-criteria"]}>
          <h3 className={styles["pilot-criteria__title"]}>
            <Target size={18} aria-hidden="true" />
            Что сравнить по итогам пилота
          </h3>
          <p className={styles["pilot-criteria__description"]}>
            Медиану первого касания, доли ответов за 15 минут и 3 рабочих часа,
            конверсию в полную оплату. При наличии данных о затратах — стоимость
            обработки обращения и привлечения оплаченного клиента.
          </p>
        </div>
      </div>
      <div className={styles["report-limits"]}>
        <h3 className={styles["report-limits__title"]}>
          Границы управленческого вывода
        </h3>
        <p className={styles["report-limits__description"]}>
          Нет данных о стоимости аутсорсинга, расходах на собственный штат и
          точных трудозатратах в пиковые дни. Экономическое преимущество
          собственной команды пока не доказано. Финальное решение — после
          сравнения скорости, конверсии и стоимости двух моделей.
        </p>
      </div>
    </section>
  );
}
