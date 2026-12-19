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
      className={styles.section}
      aria-labelledby="demand-title"
    >
      <div className={styles.sectionHeading}>
        <div>
          <h2 id="demand-title">Как менялся входящий поток</h2>
          <p>Среднесуточные обращения · июнь — август 2026</p>
        </div>
        <div className={styles.tabs} aria-label="Период">
          {months.map((m, i) => (
            <button
              key={m.name}
              aria-pressed={i === period}
              onClick={() => setPeriod(i)}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.demandGrid}>
        {(["warm", "hot"] as const).map((type) => {
          const maximum = type === "warm" ? 200 : 20;
          const change = type === "warm" ? month.warmGrowth : month.hotGrowth;
          const Icon = type === "warm" ? ChartNoAxesCombined : Flame;
          return (
            <article
              className={`${styles.panel} ${type === "warm" ? styles.warmPanel : styles.hotPanel}`}
              key={type}
            >
              <div className={styles.panelHeading}>
                <h3>
                  <span className={styles.iconBox}>
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  {type === "warm" ? "Тёплые контакты" : "Горячие заявки"}
                </h3>
                <span className={styles.unit}>в день</span>
              </div>
              <div className={styles.chartValue}>
                <strong>{month[type]}</strong>
                <span className={styles.change}>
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
              <div className={styles.chartPlot}>
                <div className={styles.axis} aria-hidden="true">
                  <span>{maximum}</span>
                  <span>{maximum / 2}</span>
                  <span>0</span>
                </div>
                <div className={styles.columns}>
                  {months.map((m, i) => (
                    <button
                      className={styles.chartColumn}
                      key={m.name}
                      aria-pressed={i === period}
                      aria-label={`${m.name}: ${m[type]} ${type === "warm" ? "тёплых контактов" : "горячих заявок"} в день`}
                      title={`${m.name}: ${m[type]} в день`}
                      onClick={() => setPeriod(i)}
                    >
                      <span className={styles.columnRail}>
                        <span
                          className={styles.columnValue}
                          style={{ bottom: `${(m[type] / maximum) * 100}%` }}
                        >
                          {m[type]}
                        </span>
                        <span
                          className={styles.columnFill}
                          style={{ transform: `scaleY(${m[type] / maximum})` }}
                        />
                      </span>
                      <span>{m.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className={styles.chartFoot}>
                <span className={styles.legendDot} />+
                {f(growth(months[2][type], months[0][type]))}% с июня по август
              </div>
            </article>
          );
        })}
        <article className={`${styles.panel} ${styles.peakPanel}`}>
          <div className={styles.panelHeading}>
            <h3>
              <span className={styles.iconBox}>
                <Zap size={18} aria-hidden="true" />
              </span>
              Когда приходит пик
            </h3>
            <span className={styles.softTag}>{d.peakDays} дня запуска</span>
          </div>
          <div className={styles.peakRows}>
            {[
              ["Средний день августа", months[2].warm],
              ["Живой запуск", d.launchContacts],
              ["Максимальный пик", d.peakContacts],
            ].map(([label, value]) => (
              <div key={label}>
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
                <span className={styles.thinTrack}>
                  <span
                    style={{
                      transform: `scaleX(${Number(value) / d.peakContacts})`,
                    }}
                  />
                </span>
              </div>
            ))}
          </div>
          <div className={styles.hotPeak}>
            <Flame size={18} aria-hidden="true" />
            <strong>{d.peakHot}</strong>
            <span>
              горячих заявок
              <br />
              за пиковый день
            </span>
          </div>
          <small>
            Сравнение с августовским средним ориентировочное: состав потока
            может различаться.
          </small>
        </article>
      </div>
      <div className={styles.sectionNote}>
        <span>
          В выбранном месяце{" "}
          <b>1 горячая заявка на {f(month.ratio)} тёплого контакта</b>
        </span>
        <span>Группы не суммируются: их независимость не установлена.</span>
      </div>
    </section>
  );
}
