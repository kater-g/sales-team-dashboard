import { useState } from "react";
import {
  Calculator,
  Minus,
  Plus,
  Users,
  ShieldCheck,
  Info,
} from "lucide-react";
import {
  source as d,
  staffing as s,
  capacity,
  format as f,
} from "../analytics";
import styles from "../App.module.css";
export default function Workforce() {
  const [managers, setManagers] = useState(s.shift);
  const result = capacity(managers);
  return (
    <section
      id="workforce"
      className={styles.section}
      aria-labelledby="workforce-title"
    >
      <div className={styles.sectionHeading}>
        <div>
          <h2 id="workforce-title">Команда под вашу нагрузку</h2>
          <p>Смоделируйте смену. Проверьте запас мощности.</p>
        </div>
        <span className={styles.sectionMeta}>
          <Calculator size={16} aria-hidden="true" />
          Интерактивная модель
        </span>
      </div>
      <div className={styles.workforceGrid}>
        <article className={`${styles.panel} ${styles.calculator}`}>
          <div className={styles.panelHeading}>
            <h3>Менеджеров в смене</h3>
            <span className={styles.status} data-status={result.status}>
              {result.status === "Баланс"
                ? "Баланс · минимально достаточно"
                : result.status}
            </span>
          </div>
          <div className={styles.calcControls}>
            <button
              aria-label="Уменьшить смену"
              disabled={managers === 3}
              onClick={() => setManagers((n) => n - 1)}
            >
              <Minus size={20} aria-hidden="true" />
            </button>
            <div>
              <strong>{managers}</strong>
              <label htmlFor="managers">одновременно в смене</label>
            </div>
            <button
              aria-label="Увеличить смену"
              disabled={managers === 15}
              onClick={() => setManagers((n) => n + 1)}
            >
              <Plus size={20} aria-hidden="true" />
            </button>
          </div>
          <input
            id="managers"
            className={styles.slider}
            type="range"
            min="3"
            max="15"
            value={managers}
            onChange={(e) => setManagers(Number(e.target.value))}
            aria-valuetext={`${managers} менеджеров в смене`}
          />
          <div className={styles.rangeLabels}>
            <span>3 менеджера</span>
            <span>15 менеджеров</span>
          </div>
          <div className={styles.capacityHeading}>
            <span>Доступная мощность</span>
            <b>
              {result.hours} ч <span>/ {d.demandHours} ч нужно</span>
            </b>
          </div>
          <div className={styles.capacityTrack} aria-hidden="true">
            <div
              className={styles.capacityFill}
              data-status={result.status}
              style={{
                transform: `scaleX(${result.hours / (15 * d.usefulHours)})`,
              }}
            />
            {Array.from({ length: 14 }, (_, i) => (
              <i key={i} style={{ left: `${((i + 1) / 15) * 100}%` }} />
            ))}
            <span
              className={styles.capacityMark}
              style={{
                left: `${(d.demandHours / (15 * d.usefulHours)) * 100}%`,
              }}
            />
          </div>
          <div className={styles.capacityLabels}>
            <span>0 ч</span>
            <span>Потребность {d.demandHours} ч</span>
            <span>{15 * d.usefulHours} ч</span>
          </div>
          <div
            className={styles.calcResults}
            aria-live="polite"
            aria-atomic="true"
          >
            <div>
              <strong>{f(result.utilization)}%</strong>
              <span>расчётная загрузка</span>
            </div>
            <div>
              <strong>{f(result.perPerson, 2)} ч</strong>
              <span>работы на человека</span>
            </div>
            <div>
              <strong>
                {result.balance > 0 ? "+" : ""}
                {f(result.balance)} ч
              </strong>
              <span>баланс мощности</span>
            </div>
            <p data-status={result.status}>
              {result.status === "Дефицит"
                ? `Не хватает ${f(-result.balance)} часов в день. Нагрузка превышает ${d.usefulHours} полезных часов на человека.`
                : result.status === "Баланс"
                  ? "Минимально достаточная смена. Один час запаса не заменяет резерв на отсутствие сотрудников."
                  : `Запас мощности — ${f(result.balance)} часов в день. Пики запусков планируются отдельно.`}
            </p>
          </div>
        </article>
        <aside className={styles.staffing}>
          <div className={`${styles.panel} ${styles.staffBase}`}>
            <h3>
              <span className={styles.iconBox}>
                <Users size={18} aria-hidden="true" />
              </span>
              Базовый штат
            </h3>
            <p className={styles.fixedLabel}>
              Фиксированный расчёт · не зависит от слайдера
            </p>
            <dl className={styles.staffRows}>
              {[
                [
                  s.shift,
                  "в ежедневной смене",
                  `${s.weekly} человеко-смен в неделю`,
                ],
                [s.sixDays, "сотрудников при 6/1", "исходное допущение"],
                [s.base, "сотрудников при 5/2", "рекомендуемый базовый график"],
              ].map(([value, label, hint]) => (
                <div key={label}>
                  <dd>{value}</dd>
                  <dt>
                    {label}
                    <span>{hint}</span>
                  </dt>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.staffRecommended}>
            <div>
              <ShieldCheck size={20} aria-hidden="true" />
              <span>С операционным резервом</span>
            </div>
            <strong>
              {s.recommended.join("–")}
              <span>менеджеров</span>
            </strong>
            <p>
              +20–30% сверх базы при 5/2 — аналитическое допущение. Не
              гарантирует покрытие максимальных пиков.
            </p>
          </div>
        </aside>
      </div>
      <details className={styles.method}>
        <summary>
          <Info size={16} aria-hidden="true" />
          Методология и допущения расчёта
        </summary>
        <div>
          <p>
            Потребность: {d.demandHours} полезных часов в день; один менеджер —{" "}
            {d.usefulHours} полезных часов за смену. Минимум: ⌈{d.demandHours} /{" "}
            {d.usefulHours}⌉ = {s.shift}. Недельная потребность: {s.shift} ×{" "}
            {d.days} = {s.weekly} человеко-смен. Штат: ⌈{s.weekly} / 6⌉ ={" "}
            {s.sixDays} при 6/1; ⌈{s.weekly} / 5⌉ = {s.base} при 5/2.
          </p>
          <p>
            Резерв: ⌈{s.base} × 1,2⌉ = {s.recommended[0]}, ⌈{s.base} × 1,3⌉ ={" "}
            {s.recommended[1]}. Мощность = менеджеры × {d.usefulHours}; работа
            на человека = {d.demandHours} / менеджеры; баланс = мощность −{" "}
            {d.demandHours}; загрузка = {d.demandHours} / мощность × 100%.
          </p>
          <p>
            Семь менеджеров — баланс, восемь и более — резерв. Загрузка может
            превышать 100%. Полезные часы и фиксированная потребность —
            допущения модели; помесячные трудозатраты неизвестны.
          </p>
        </div>
      </details>
    </section>
  );
}
