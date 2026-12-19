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
      className={styles.section}
      aria-labelledby="funnel-title"
    >
      <div className={styles.sectionHeading}>
        <div>
          <h2 id="funnel-title">Горячие заявки — первый приоритет</h2>
          <p>Путь от первого контакта до полной оплаты</p>
        </div>
        <div className={styles.tabs} aria-label="Тип обращений">
          <button
            aria-pressed={type === "warm"}
            onClick={() => setType("warm")}
          >
            Тёплые контакты
          </button>
          <button aria-pressed={type === "hot"} onClick={() => setType("hot")}>
            Горячие заявки
          </button>
        </div>
      </div>
      <div className={styles.funnelGrid}>
        <article className={`${styles.panel} ${styles.flowPanel}`}>
          <div className={styles.panelHeading}>
            <h3>
              <span className={styles.iconBox}>
                <Filter size={18} aria-hidden="true" />
              </span>
              Воронка {type === "warm" ? "тёплых контактов" : "горячих заявок"}
            </h3>
            <span className={styles.unit}>База — 100 обращений</span>
          </div>
          <div className={styles.flowVisual}>
            <svg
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
          <ol className={styles.flowStages}>
            {values.map((value, i) => (
              <li
                key={stages[i]}
                style={{ left: `${(points[i].x / 744) * 100}%` }}
              >
                <strong>{value}%</strong>
                <span>{stages[i]}</span>
              </li>
            ))}
          </ol>
          <p className={styles.flowCaption}>
            Каждый этап — доля от первоначальных 100, а не конверсия из
            предыдущего этапа.
          </p>
        </article>
        <aside className={`${styles.panel} ${styles.conversionPanel}`}>
          <h3>
            <span className={styles.iconBox}>
              <CircleCheck size={18} aria-hidden="true" />
            </span>
            Полная оплата за 14 дней
          </h3>
          <div className={styles.conversionPair}>
            <div>
              <strong>
                {d.funnel.warm[3]}
                <span>%</span>
              </strong>
              <span>Тёплые</span>
            </div>
            <ArrowUpRight size={24} aria-hidden="true" />
            <div>
              <strong>
                {d.funnel.hot[3]}
                <span>%</span>
              </strong>
              <span>Горячие</span>
            </div>
          </div>
          <div className={styles.conversionDifference}>
            <b>×{f(comparison.ratio)}</b>
            <span>
              выше конверсия
              <br />+{comparison.difference} п. п.
            </span>
          </div>
          <p>
            {type === "hot"
              ? "Горячие заявки стоит обрабатывать в первую очередь."
              : "Тёплым контактам нужен последовательный процесс сопровождения."}
          </p>
          <small>
            Сравнение групп не доказывает конкретный прирост продаж при
            сокращении времени ответа.
          </small>
        </aside>
      </div>
    </section>
  );
}
