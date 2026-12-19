import { useId, useState } from "react";
import { Filter, ArrowUpRight, CircleCheck } from "lucide-react";
import { source as d, comparison, format as f } from "../analytics";
import styles from "../App.module.css";
const stages = [
  "Исходная база",
  "Начали диалог",
  "Заказ / внесли деньги",
  "Полная оплата за 14 дней",
];
export default function Funnel() {
  const [type, setType] = useState<"warm" | "hot">("warm");
  const values = d.funnel[type];
  const gradient = useId();
  const points = values.map((v, i) => ({
    x: 24 + i * 232,
    top: 110 - v * 0.86,
    bottom: 110 + v * 0.86,
  }));
  const path = `M ${points[0].x} ${points[0].top} ${points
    .slice(1)
    .map(
      (p, i) =>
        `C ${points[i].x + 116} ${points[i].top}, ${p.x - 116} ${p.top}, ${p.x} ${p.top}`,
    )
    .join(
      " ",
    )} L ${points[3].x} ${points[3].bottom} ${[2, 1, 0].map((i) => `C ${points[i + 1].x - 116} ${points[i + 1].bottom}, ${points[i].x + 116} ${points[i].bottom}, ${points[i].x} ${points[i].bottom}`).join(" ")} Z`;
  return (
    <section
      id="funnel"
      className={styles["report-section"]}
      aria-labelledby="funnel-title"
    >
      <div className={styles["report-section__heading"]}>
        <div>
          <h2 className={styles["report-section__title"]} id="funnel-title">
            Горячие заявки — первый приоритет
          </h2>
          <p className={styles["report-section__description"]}>
            Путь от первого контакта до полной оплаты
          </p>
        </div>
        <div className={styles["segmented-control"]} aria-label="Тип обращений">
          <button
            className={styles["segmented-control__button"]}
            aria-pressed={type === "warm"}
            onClick={() => setType("warm")}
          >
            Тёплые контакты
          </button>
          <button
            className={styles["segmented-control__button"]}
            aria-pressed={type === "hot"}
            onClick={() => setType("hot")}
          >
            Горячие заявки
          </button>
        </div>
      </div>
      <div className={styles["funnel"]}>
        <article
          className={`${styles["analytics-card"]} ${styles["sales-flow"]}`}
        >
          <div className={styles["analytics-card__heading"]}>
            <h3 className={styles["analytics-card__title"]}>
              <span className={styles["icon-badge"]}>
                <Filter size={18} aria-hidden="true" />
              </span>
              Воронка {type === "warm" ? "тёплых контактов" : "горячих заявок"}
            </h3>
            <span className={styles["analytics-card__unit"]}>
              База — 100 обращений
            </span>
          </div>
          <div className={styles["sales-flow__visual"]}>
            <svg
              className={styles["sales-flow__svg"]}
              viewBox="0 0 744 220"
              role="img"
              aria-label={`Воронка от исходной базы 100: ${values.join(" → ")}. Высота потока пропорциональна доле от исходной базы.`}
            >
              <defs>
                <linearGradient id={gradient} x1="0" x2="1">
                  <stop offset="0%" stopColor="var(--lime)" />
                  <stop offset="100%" stopColor="var(--primary)" />
                </linearGradient>
              </defs>
              <path
                d={path}
                fill={`url(#${gradient})`}
                fillOpacity=".7"
                stroke="var(--chart-outline)"
                strokeWidth="1.5"
              />
              {points.map((p, i) => (
                <g key={stages[i]}>
                  <line
                    x1={p.x}
                    x2={p.x}
                    y1="12"
                    y2="208"
                    stroke="var(--primary-dark)"
                    strokeWidth="1"
                  />
                  <circle cx={p.x} cy="110" r="4" fill="var(--primary-dark)" />
                </g>
              ))}
            </svg>
          </div>
          <ol className={styles["sales-flow__stages"]}>
            {values.map((value, i) => (
              <li
                className={styles["sales-flow__stage"]}
                key={stages[i]}
                style={{ left: `${(points[i].x / 744) * 100}%` }}
              >
                <strong className={styles["sales-flow__value"]}>
                  {value}%
                </strong>
                <span className={styles["sales-flow__label"]}>{stages[i]}</span>
              </li>
            ))}
          </ol>
          <p className={styles["sales-flow__caption"]}>
            Каждый этап — доля от первоначальных 100, а не конверсия из
            предыдущего этапа.
          </p>
        </article>
        <aside
          className={`${styles["analytics-card"]} ${styles["conversion"]}`}
        >
          <h3
            className={`${styles["analytics-card__title"]} ${styles["conversion__title"]}`}
          >
            <span className={styles["icon-badge"]}>
              <CircleCheck size={18} aria-hidden="true" />
            </span>
            Полная оплата за 14 дней
          </h3>
          <div className={styles["conversion__pair"]}>
            <div className={styles["conversion__group"]}>
              <strong className={styles["conversion__value"]}>
                {d.funnel.warm[3]}
                <span className={styles["conversion__unit"]}>%</span>
              </strong>
              <span className={styles["conversion__label"]}>Тёплые</span>
            </div>
            <ArrowUpRight
              className={styles["conversion__arrow"]}
              size={24}
              aria-hidden="true"
            />
            <div className={styles["conversion__group"]}>
              <strong
                className={`${styles["conversion__value"]} ${styles["conversion__value--hot"]}`}
              >
                {d.funnel.hot[3]}
                <span className={styles["conversion__unit"]}>%</span>
              </strong>
              <span className={styles["conversion__label"]}>Горячие</span>
            </div>
          </div>
          <div className={styles["conversion__difference"]}>
            <b className={styles["conversion__ratio"]}>
              ×{f(comparison.ratio)}
            </b>
            <span className={styles["conversion__ratio-label"]}>
              выше конверсия
              <br />+{comparison.difference} п. п.
            </span>
          </div>
          <p className={styles["conversion__description"]}>
            {type === "hot"
              ? "Горячие заявки стоит обрабатывать в первую очередь."
              : "Тёплым контактам нужен последовательный процесс сопровождения."}
          </p>
          <small className={styles["conversion__note"]}>
            Сравнение групп не доказывает конкретный прирост продаж при
            сокращении времени ответа.
          </small>
        </aside>
      </div>
    </section>
  );
}
