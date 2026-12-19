import { useState } from "react";
import { ArrowUpRight, ChartNoAxesCombined, Flame, Zap } from "lucide-react";
import {
  months,
  monthStats,
  growth,
  format as f,
  source as d,
} from "../analytics";
import styles from "../App.module.css";
export default function Demand() {
  const [period, setPeriod] = useState(2);
  const month = monthStats(period);
  return (
    <section
      id="demand"
      className={styles["report-section"]}
      aria-labelledby="demand-title"
    >
      <div className={styles["report-section__heading"]}>
        <div>
          <h2 className={styles["report-section__title"]} id="demand-title">
            Как менялся входящий поток
          </h2>
          <p className={styles["report-section__description"]}>
            Среднесуточные обращения · июнь — август 2026
          </p>
        </div>
        <div className={styles["segmented-control"]} aria-label="Период">
          {months.map((m, i) => (
            <button
              className={styles["segmented-control__button"]}
              key={m.name}
              aria-pressed={i === period}
              onClick={() => setPeriod(i)}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>
      <div className={styles["demand"]}>
        {(["warm", "hot"] as const).map((type) => {
          const maximum = type === "warm" ? 200 : 20;
          const change = type === "warm" ? month.warmGrowth : month.hotGrowth;
          const Icon = type === "warm" ? ChartNoAxesCombined : Flame;
          return (
            <article
              className={`${styles["analytics-card"]} ${styles["demand-chart"]} ${type === "warm" ? styles["demand-chart--warm"] : styles["demand-chart--hot"]}`}
              key={type}
            >
              <div className={styles["analytics-card__heading"]}>
                <h3 className={styles["analytics-card__title"]}>
                  <span className={styles["icon-badge"]}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  {type === "warm" ? "Тёплые контакты" : "Горячие заявки"}
                </h3>
                <span className={styles["analytics-card__unit"]}>в день</span>
              </div>
              <div className={styles["demand-chart__summary"]}>
                <strong className={styles["demand-chart__total"]}>
                  {month[type]}
                </strong>
                <span className={styles["demand-chart__change"]}>
                  {change === null ? (
                    "Нет данных за май"
                  ) : (
                    <>
                      <ArrowUpRight size={14} aria-hidden="true" />+{f(change)}%
                      к прошлому месяцу
                    </>
                  )}
                </span>
              </div>
              <div className={styles["demand-chart__plot"]}>
                <div
                  className={styles["demand-chart__axis"]}
                  aria-hidden="true"
                >
                  <span className={styles["demand-chart__tick"]}>
                    {maximum}
                  </span>
                  <span className={styles["demand-chart__tick"]}>
                    {maximum / 2}
                  </span>
                  <span className={styles["demand-chart__tick"]}>0</span>
                </div>
                <div className={styles["demand-chart__columns"]}>
                  {months.map((m, i) => (
                    <button
                      className={styles["demand-chart__column"]}
                      key={m.name}
                      aria-pressed={i === period}
                      aria-label={`${m.name}: ${m[type]} ${type === "warm" ? "тёплых контактов" : "горячих заявок"} в день`}
                      title={`${m.name}: ${m[type]} в день`}
                      onClick={() => setPeriod(i)}
                    >
                      <span className={styles["demand-chart__rail"]}>
                        <span
                          className={styles["demand-chart__value"]}
                          style={{ bottom: `${(m[type] / maximum) * 100}%` }}
                        >
                          {m[type]}
                        </span>
                        <span
                          className={styles["demand-chart__fill"]}
                          style={{ height: `${(m[type] / maximum) * 100}%` }}
                        />
                      </span>
                      <span className={styles["demand-chart__period"]}>
                        {m.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className={styles["demand-chart__caption"]}>
                <span className={styles["demand-chart__marker"]} />+
                {f(growth(months[2][type], months[0][type]))}% с июня по август
              </div>
            </article>
          );
        })}
        <article
          className={`${styles["analytics-card"]} ${styles["peak-load"]}`}
        >
          <div className={styles["analytics-card__heading"]}>
            <h3 className={styles["analytics-card__title"]}>
              <span className={styles["icon-badge"]}>
                <Zap size={18} aria-hidden="true" />
              </span>
              Когда приходит пик
            </h3>
            <span className={styles["badge"]}>{d.peakDays} дня запуска</span>
          </div>
          <div className={styles["peak-load__rows"]}>
            {[
              ["Средний день августа", months[2].warm],
              ["Живой запуск", d.launchContacts],
              ["Максимальный пик", d.peakContacts],
            ].map(([label, value]) => (
              <div key={label}>
                <div className={styles["peak-load__row-heading"]}>
                  <span>{label}</span>
                  <strong className={styles["peak-load__value"]}>
                    {value}
                  </strong>
                </div>
                <span className={styles["peak-load__track"]}>
                  <span
                    className={styles["peak-load__fill"]}
                    style={{
                      transform: `scaleX(${Number(value) / d.peakContacts})`,
                    }}
                  />
                </span>
              </div>
            ))}
          </div>
          <div className={styles["peak-load__hot"]}>
            <Flame size={18} aria-hidden="true" />
            <strong className={styles["peak-load__hot-value"]}>
              {d.peakHot}
            </strong>
            <span className={styles["peak-load__hot-label"]}>
              горячих заявок
              <br />
              за пиковый день
            </span>
          </div>
          <small className={styles["peak-load__note"]}>
            Сравнение с августовским средним ориентировочное: состав потока
            может различаться.
          </small>
        </article>
      </div>
      <div className={styles["report-section__note"]}>
        <span>
          В выбранном месяце{" "}
          <b className={styles["report-section__emphasis"]}>
            1 горячая заявка на {f(month.ratio)} тёплого контакта
          </b>
        </span>
        <span>Группы не суммируются: их независимость не установлена.</span>
      </div>
    </section>
  );
}
