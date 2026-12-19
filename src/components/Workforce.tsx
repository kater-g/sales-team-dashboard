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
const statusModifiers = {
  Дефицит: "deficit",
  Баланс: "balanced",
  Резерв: "reserve",
} as const;

export default function Workforce() {
  const [managers, setManagers] = useState(s.shift);
  const result = capacity(managers);
  const statusModifier = statusModifiers[result.status];
  return (
    <section
      id="workforce"
      className={styles["report-section"]}
      aria-labelledby="workforce-title"
    >
      <div className={styles["report-section__heading"]}>
        <div>
          <h2 className={styles["report-section__title"]} id="workforce-title">
            Команда под вашу нагрузку
          </h2>
          <p className={styles["report-section__description"]}>
            Смоделируйте смену. Проверьте запас мощности.
          </p>
        </div>
        <span className={styles["report-section__meta"]}>
          <Calculator size={16} aria-hidden="true" />
          Интерактивная модель
        </span>
      </div>
      <div className={styles["workforce"]}>
        <article
          className={`${styles["analytics-card"]} ${styles["shift-calculator"]} ${styles[`shift-calculator--${statusModifier}`]}`}
        >
          <div className={styles["analytics-card__heading"]}>
            <h3
              className={`${styles["analytics-card__title"]} ${styles["shift-calculator__title"]}`}
            >
              Менеджеров в смене
            </h3>
            <span className={styles["shift-calculator__status"]}>
              {result.status === "Баланс"
                ? "Баланс · минимально достаточно"
                : result.status}
            </span>
          </div>
          <div className={styles["shift-calculator__controls"]}>
            <button
              className={styles["shift-calculator__button"]}
              aria-label="Уменьшить смену"
              disabled={managers === 3}
              onClick={() => setManagers((n) => n - 1)}
            >
              <Minus size={20} aria-hidden="true" />
            </button>
            <div className={styles["shift-calculator__selection"]}>
              <strong className={styles["shift-calculator__count"]}>
                {managers}
              </strong>
              <label
                className={styles["shift-calculator__label"]}
                htmlFor="managers"
              >
                одновременно в смене
              </label>
            </div>
            <button
              className={styles["shift-calculator__button"]}
              aria-label="Увеличить смену"
              disabled={managers === 15}
              onClick={() => setManagers((n) => n + 1)}
            >
              <Plus size={20} aria-hidden="true" />
            </button>
          </div>
          <input
            id="managers"
            className={styles["shift-calculator__slider"]}
            type="range"
            min="3"
            max="15"
            value={managers}
            onChange={(e) => setManagers(Number(e.target.value))}
            aria-valuetext={`${managers} менеджеров в смене`}
          />
          <div className={styles["shift-calculator__range-labels"]}>
            <span>3 менеджера</span>
            <span>15 менеджеров</span>
          </div>
          <div className={styles["capacity__heading"]}>
            <span>Доступная мощность</span>
            <b className={styles["capacity__value"]}>
              {result.hours} ч{" "}
              <span className={styles["capacity__requirement"]}>
                / {d.demandHours} ч нужно
              </span>
            </b>
          </div>
          <div className={styles["capacity"]} aria-hidden="true">
            <div
              className={styles["capacity__fill"]}
              style={{
                transform: `scaleX(${result.hours / (15 * d.usefulHours)})`,
              }}
            />
            {Array.from({ length: 14 }, (_, i) => (
              <i
                className={styles["capacity__tick"]}
                key={i}
                style={{ left: `${((i + 1) / 15) * 100}%` }}
              />
            ))}
            <span
              className={styles["capacity__mark"]}
              style={{
                left: `${(d.demandHours / (15 * d.usefulHours)) * 100}%`,
              }}
            />
          </div>
          <div className={styles["capacity__labels"]}>
            <span>0 ч</span>
            <span>Потребность {d.demandHours} ч</span>
            <span>{15 * d.usefulHours} ч</span>
          </div>
          <div
            className={styles["shift-calculator__results"]}
            aria-live="polite"
            aria-atomic="true"
          >
            <div className={styles["shift-calculator__result"]}>
              <strong className={styles["shift-calculator__result-value"]}>
                {f(result.utilization)}%
              </strong>
              <span className={styles["shift-calculator__result-label"]}>
                расчётная загрузка
              </span>
            </div>
            <div className={styles["shift-calculator__result"]}>
              <strong className={styles["shift-calculator__result-value"]}>
                {f(result.perPerson, 2)} ч
              </strong>
              <span className={styles["shift-calculator__result-label"]}>
                работы на человека
              </span>
            </div>
            <div className={styles["shift-calculator__result"]}>
              <strong className={styles["shift-calculator__result-value"]}>
                {result.balance > 0 ? "+" : ""}
                {f(result.balance)} ч
              </strong>
              <span className={styles["shift-calculator__result-label"]}>
                баланс мощности
              </span>
            </div>
            <p className={styles["shift-calculator__message"]}>
              {result.status === "Дефицит"
                ? `Не хватает ${f(-result.balance)} часов в день. Нагрузка превышает ${d.usefulHours} полезных часов на человека.`
                : result.status === "Баланс"
                  ? "Минимально достаточная смена. Один час запаса не заменяет резерв на отсутствие сотрудников."
                  : `Запас мощности — ${f(result.balance)} часов в день. Пики запусков планируются отдельно.`}
            </p>
          </div>
        </article>
        <aside className={styles["staffing"]}>
          <div
            className={`${styles["analytics-card"]} ${styles["staffing__base"]}`}
          >
            <h3 className={styles["analytics-card__title"]}>
              <span className={styles["icon-badge"]}>
                <Users size={18} aria-hidden="true" />
              </span>
              Базовый штат
            </h3>
            <p className={styles["staffing__note"]}>
              Фиксированный расчёт · не зависит от слайдера
            </p>
            <dl className={styles["staffing__rows"]}>
              {[
                [
                  s.shift,
                  "в ежедневной смене",
                  `${s.weekly} человеко-смен в неделю`,
                ],
                [s.sixDays, "сотрудников при 6/1", "исходное допущение"],
                [s.base, "сотрудников при 5/2", "рекомендуемый базовый график"],
              ].map(([value, label, hint]) => (
                <div className={styles["staffing__row"]} key={label}>
                  <dt className={styles["staffing__label"]}>
                    {label}
                    <span className={styles["staffing__hint"]}>{hint}</span>
                  </dt>
                  <dd className={styles["staffing__value"]}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles["staff-recommendation"]}>
            <div className={styles["staff-recommendation__heading"]}>
              <ShieldCheck size={20} aria-hidden="true" />
              <span>С операционным резервом</span>
            </div>
            <strong className={styles["staff-recommendation__value"]}>
              {s.recommended.join("–")}
              <span className={styles["staff-recommendation__unit"]}>
                менеджеров
              </span>
            </strong>
            <p className={styles["staff-recommendation__note"]}>
              +20–30% сверх базы при 5/2 — аналитическое допущение. Не
              гарантирует покрытие максимальных пиков.
            </p>
          </div>
        </aside>
      </div>
      <details className={styles["methodology"]}>
        <summary className={styles["methodology__toggle"]}>
          <Info size={16} aria-hidden="true" />
          Методология и допущения расчёта
        </summary>
        <div className={styles["methodology__content"]}>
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
