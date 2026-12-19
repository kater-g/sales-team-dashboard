import { useState } from "react";
import {
  capacity,
  comparison,
  format as f,
  growth,
  months,
  monthStats,
  source as d,
  staffing as s,
} from "./analytics";
import styles from "./App.module.css";
const stages = [
  "Исходная база",
  "Начали диалог",
  "Оформили заказ / внесли деньги",
  "Полностью оплатили за 14 дней",
];
function SectionTitle({ title, text }: { title: string; text: string }) {
  return (
    <div className={styles.sectionTitle}>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}
function Change({ value }: { value: number | null }) {
  return (
    <span className={styles.change}>
      {value === null ? "Нет данных за май" : `+${f(value)}% к прошлому месяцу`}
    </span>
  );
}
export default function App() {
  const [period, setPeriod] = useState(2);
  const [funnel, setFunnel] = useState<"warm" | "hot">("warm");
  const [managers, setManagers] = useState(s.shift);
  const month = monthStats(period);
  const result = capacity(managers);
  const funnelData = d.funnel[funnel];
  return (
    <>
      <a className={styles.skip} href="#content">
        К содержанию
      </a>
      <header className={styles.header}>
        <a className={styles.brand} href="#">
          NovaSkill<span>Аналитический отчёт</span>
        </a>
        <nav aria-label="Разделы отчёта">
          <a href="#demand">Динамика</a>
          <a href="#funnel">Воронка</a>
          <a href="#workforce">Расчёт команды</a>
        </nav>
        <span className={styles.reportDate}>Июнь — август 2026</span>
      </header>
      <main id="content" className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <h1 id="hero-title">
              Собственная команда.
              <br />
              <span>Взвешенное решение.</span>
            </h1>
            <p>
              Поток обращений почти удвоился. Оцениваем нагрузку, качество
              обработки и численность будущего отдела продаж NovaSkill.
            </p>
            <a className={styles.primary} href="#recommendation">
              Показать рекомендацию <span aria-hidden="true">↗</span>
            </a>
            <div className={styles.sources}>
              CRM · Телефония · Платформа курса
              <br />
              Вымышленные данные тестового задания
            </div>
          </div>
          <aside className={styles.summary}>
            <h2>Переходить поэтапно</h2>
            <p>
              Запустить пилот собственной команды, сохранив подрядчика на пики
              запусков.
            </p>
            <div className={styles.recommended}>
              <strong>{s.recommended.join("–")}</strong>
              <span>
                менеджеров в штате
                <br />с операционным резервом
              </span>
            </div>
            <div className={styles.summaryFoot}>
              <span>{s.shift} в смене</span>
              <span>{s.base} — база при 5/2</span>
            </div>
            <small>
              Резерв 20–30% — аналитическое допущение. Экономическое
              преимущество пока не доказано.
            </small>
          </aside>
        </section>
        <div className={styles.headlineMetrics}>
          <div>
            <strong>+{f(growth(months[2].warm, months[0].warm))}%</strong>
            <span>рост тёплых контактов за лето</span>
          </div>
          <div>
            <strong>{d.eveningShare}%</strong>
            <span>потока приходит вечером</span>
          </div>
          <div>
            <strong>{d.response.median}</strong>
            <span>медиана первого касания</span>
          </div>
          <div>
            <strong>×{f(comparison.ratio)}</strong>
            <span>конверсия горячих к тёплым</span>
          </div>
        </div>
        <section id="demand">
          <SectionTitle
            title="Поток растёт. Вместе с ним — нагрузка."
            text="Среднесуточные обращения за три месяца. Два типа потока показаны отдельно: их независимость не установлена."
          />
          <div className={styles.toolbar}>
            <div className={styles.tabs} aria-label="Месяц отчёта">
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
            <span>В среднем за день</span>
          </div>
          <div className={styles.chartGrid}>
            {(["warm", "hot"] as const).map((type) => (
              <div className={styles.chart} key={type}>
                <div className={styles.chartTop}>
                  <div>
                    <h3>
                      {type === "warm" ? "Тёплые контакты" : "Горячие заявки"}
                    </h3>
                    <Change
                      value={
                        type === "warm" ? month.warmGrowth : month.hotGrowth
                      }
                    />
                  </div>
                  <strong>{month[type]}</strong>
                </div>
                <div className={styles.bars}>
                  {months.map((m, i) => (
                    <div className={styles.barColumn} key={m.name}>
                      <span>{m[type]}</span>
                      <div className={styles.barSpace}>
                        <div
                          className={`${styles.bar} ${type === "hot" ? styles.hotBar : ""} ${i === period ? styles.selectedBar : ""}`}
                          style={{
                            height: `${(m[type] / Math.max(...months.map((m) => m[type]))) * 100}%`,
                          }}
                        />
                      </div>
                      <span>{m.name}</span>
                    </div>
                  ))}
                </div>
                <p>
                  {type === "warm"
                    ? `+${f(growth(months[2].warm, months[0].warm))}%`
                    : `+${f(growth(months[2].hot, months[0].hot))}%`}{" "}
                  с июня по август · собственная шкала
                </p>
              </div>
            ))}
          </div>
          <div className={styles.contextRow}>
            <p>
              В{" "}
              {month.name === "Июнь"
                ? "июне"
                : month.name === "Июль"
                  ? "июле"
                  : "августе"}{" "}
              на одну горячую заявку приходится{" "}
              <strong>{f(month.ratio)} тёплого контакта</strong>.
            </p>
            <div>
              <span>
                Живой запуск <b>{d.launchContacts}</b>
              </span>
              <span>
                Максимальный пик <b>{d.peakContacts}</b>
              </span>
              <span>
                Пик горячих <b>{d.peakHot}</b>
              </span>
            </div>
          </div>
        </section>
        <section id="operations">
          <SectionTitle
            title="Вечер — главное окно возможностей"
            text="Важно пересмотреть распределение смен и процессы обработки. Одной численностью задержку ответа объяснить нельзя."
          />
          <div className={styles.operationsGrid}>
            <div>
              <div className={styles.evening}>
                <strong>{d.eveningShare}%</strong>
                <div>
                  <h3>
                    {d.eveningStart}–{d.eveningEnd}
                  </h3>
                  <p>контактов поступают в этот интервал</p>
                </div>
              </div>
              <div
                className={styles.splitBar}
                aria-label="64 процента вечером, 36 процентов в остальное время"
              >
                <span style={{ width: `${d.eveningShare}%` }} />
                <span />
              </div>
              <div className={styles.legend}>
                <span>64% вечером</span>
                <span>{100 - d.eveningShare}% в другое время</span>
              </div>
              <p>
                Отдел работает {d.days} дней в неделю. Пик запуска обычно длится{" "}
                {d.peakDays} дня. Почасовая структура остального потока
                неизвестна.
              </p>
              <h3 className={styles.subhead}>Скорость ответа</h3>
              <dl className={styles.response}>
                <div>
                  <dt>Медиана первого касания</dt>
                  <dd>{d.response.median}</dd>
                </div>
                <div>
                  <dt>Ответ за 15 минут</dt>
                  <dd>{d.response.within15}%</dd>
                </div>
                <div>
                  <dt>Ответ за 3 рабочих часа</dt>
                  <dd>{d.response.within3h}%</dd>
                </div>
                <div>
                  <dt>Сначала отвечает только автоматика</dt>
                  <dd>{d.response.automation}%</dd>
                </div>
              </dl>
              <small>
                Доли пересекаются: ответ за 15 минут может входить в ответ за 3
                часа. Подключение человека после автоматики не гарантировано.
              </small>
            </div>
            <div className={styles.team}>
              <h3>Как работает подрядчик</h3>
              <dl className={styles.response}>
                {[
                  ["В штате", `${d.team.staff} менеджеров`],
                  ["В среднем в смене", f(d.team.shift)],
                  ["Попыток звонка / человек в день", d.team.calls],
                  ["Сообщений / человек в день", d.team.messages],
                  [
                    "Телефонная активность, с гудками",
                    `${d.team.phoneMinutes} мин/день`,
                  ],
                  [
                    "Зафиксированная активность / человек",
                    `${f(d.team.activityHours)} ч/день`,
                  ],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p>
                <strong>{f(d.team.shift * d.team.activityHours, 2)} ч</strong>{" "}
                зафиксированной активности команды в день.
              </p>
              <small>
                Активность и полезная работа — разные показатели. Сравнение с
                потребностью в {d.demandHours} ч не доказывает избыток мощности.
              </small>
            </div>
          </div>
        </section>
        <section id="funnel">
          <SectionTitle
            title="Горячим заявкам — первый приоритет"
            text="Каждый этап — доля от исходной базы в 100 обращений, а не конверсия из предыдущего этапа."
          />
          <div className={styles.funnelGrid}>
            <div>
              <div className={styles.tabs} aria-label="Тип обращений">
                <button
                  aria-pressed={funnel === "warm"}
                  onClick={() => setFunnel("warm")}
                >
                  Тёплые контакты
                </button>
                <button
                  aria-pressed={funnel === "hot"}
                  onClick={() => setFunnel("hot")}
                >
                  Горячие заявки
                </button>
              </div>
              <div className={styles.funnelBars}>
                {funnelData.map((value, i) => (
                  <div key={stages[i]}>
                    <div className={styles.funnelLabel}>
                      <span>{stages[i]}</span>
                      <b>{value}%</b>
                    </div>
                    <div className={styles.track}>
                      <div style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <aside className={styles.funnelNote}>
              <strong>{funnelData[3]}%</strong>
              <h3>полностью оплатили</h3>
              <p>
                {funnel === "warm"
                  ? "7 из 100 тёплых контактов доходят до полной оплаты за 14 дней."
                  : "43 из 100 горячих заявок доходят до полной оплаты за 14 дней. Их стоит обрабатывать в первую очередь."}
              </p>
              <div className={styles.comparison}>
                <b>
                  {d.funnel.warm[3]}% → {d.funnel.hot[3]}%
                </b>
                <span>
                  +{comparison.difference} п. п. · в {f(comparison.ratio)} раза
                  выше
                </span>
              </div>
              <small>
                Это сравнение групп, а не прогноз роста продаж при ускорении
                ответа.
              </small>
            </aside>
          </div>
        </section>
        <section id="workforce">
          <SectionTitle
            title="Сколько людей нужно команде?"
            text="Разделяем количество менеджеров в смене и общий штат. Модель опирается на 48 часов полезной работы в день."
          />
          <div className={styles.calculatorGrid}>
            <div className={styles.calculator}>
              <div className={styles.calcHeading}>
                <h3>Смоделируйте смену</h3>
                <span className={styles.status} data-status={result.status}>
                  {result.status}
                </span>
              </div>
              <div className={styles.managerValue}>
                <strong>{managers}</strong>
                <label htmlFor="managers">
                  менеджеров
                  <br />
                  одновременно в смене
                </label>
              </div>
              <input
                id="managers"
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
              <div
                className={styles.calcResults}
                aria-live="polite"
                aria-atomic="true"
              >
                <div>
                  <strong>{f(result.perPerson, 2)} ч</strong>
                  <span>работы на человека</span>
                </div>
                <div>
                  <strong>{f(result.hours)} ч</strong>
                  <span>доступная мощность</span>
                </div>
                <div>
                  <strong>
                    {result.balance > 0 ? "+" : ""}
                    {f(result.balance)} ч
                  </strong>
                  <span>баланс мощности</span>
                </div>
                <div>
                  <strong>{f(result.utilization)}%</strong>
                  <span>расчётная загрузка</span>
                </div>
                <p>
                  {result.status === "Дефицит"
                    ? `Не хватает ${f(-result.balance)} часов в день. Нагрузка превышает полезные ${d.usefulHours} часов на человека.`
                    : result.status === "Баланс"
                      ? "Минимально достаточная смена. Один час запаса не заменяет резерв на отсутствие сотрудников."
                      : `Запас мощности — ${f(result.balance)} часов в день. Покрытие запусков нужно планировать отдельно.`}
                </p>
              </div>
            </div>
            <div className={styles.staffing}>
              <h3>От смены — к штатному расписанию</h3>
              <div className={styles.staffRow}>
                <strong>{s.shift}</strong>
                <div>
                  <b>в смене ежедневно</b>
                  <span>{s.weekly} человеко-смен в неделю</span>
                </div>
              </div>
              <div className={styles.staffRow}>
                <strong>{s.sixDays}</strong>
                <div>
                  <b>сотрудников при 6/1</b>
                  <span>сценарий из исходного допущения</span>
                </div>
              </div>
              <div className={styles.staffRow}>
                <strong>{s.base}</strong>
                <div>
                  <b>сотрудников при 5/2</b>
                  <span>рекомендуемый базовый график</span>
                </div>
              </div>
              <div className={`${styles.staffRow} ${styles.staffRecommended}`}>
                <strong>{s.recommended.join("–")}</strong>
                <div>
                  <b>с операционным резервом</b>
                  <span>+20–30% к базе при 5/2</span>
                </div>
              </div>
              <small>
                Резерв — аналитическое допущение. Он не гарантирует покрытие
                максимальных пиков.
              </small>
            </div>
          </div>
          <details className={styles.method}>
            <summary>Как устроен расчёт</summary>
            <p>
              Минимум в смене: ⌈{d.demandHours} / {d.usefulHours}⌉ = {s.shift}.
              Недельная потребность: {s.shift} × {d.days} = {s.weekly}{" "}
              человеко-смен. Штат: ⌈{s.weekly} / 6⌉ = {s.sixDays} при 6/1 или ⌈
              {s.weekly} / 5⌉ = {s.base} при 5/2. Резерв: ⌈{s.base} × 1,2⌉ ={" "}
              {s.recommended[0]}, ⌈{s.base} × 1,3⌉ = {s.recommended[1]}.
            </p>
            <p>
              Мощность = менеджеры × {d.usefulHours} ч; работа на человека ={" "}
              {d.demandHours} / менеджеры; баланс = мощность − {d.demandHours};
              загрузка = {d.demandHours} / мощность × 100%. Семь менеджеров —
              баланс, восемь и более — резерв. Полезные часы и фиксированные{" "}
              {d.demandHours} ч потребности — допущения модели; калькулятор не
              масштабирует их по месяцам.
            </p>
          </details>
        </section>
        <section id="recommendation" className={styles.recommendation}>
          <div>
            <h2>
              Сначала пилот.
              <br />
              Затем — решение о переходе.
            </h2>
            <p>
              Рекомендуем поэтапно создавать собственный отдел: {s.base}{" "}
              менеджеров при 5/2, ориентир — {s.recommended.join("–")} с
              резервом. Усильте вечерние смены и ускорьте обработку горячих
              заявок, сохранив внешний ресурс на пики.
            </p>
            <h3>Что сравнить по итогам пилота</h3>
            <p>
              Медиану первого касания, доли ответов за 15 минут и 3 рабочих
              часа, конверсию в полную оплату. При наличии затрат — стоимость
              обработки обращения и привлечения оплаченного клиента.
            </p>
          </div>
          <ol className={styles.plan}>
            {[
              "Организовать пилот собственной команды",
              "Усилить смены с 18:30 до 22:30",
              "Приоритизировать горячие заявки",
              "Сохранить подрядчика на пики запусков",
              "Сравнить пилот с текущей моделью",
            ].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className={styles.limits}>
            <h3>Граница управленческого вывода</h3>
            <p>
              Нет данных о стоимости аутсорсинга, расходах на собственный штат и
              точных трудозатратах в пиковые дни. Экономическое преимущество
              собственной команды пока не доказано. Финальное решение — после
              сравнения скорости, конверсии и стоимости двух моделей.
            </p>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <a className={styles.brand} href="#">
          NovaSkill
        </a>
        <span>Учебный аналитический отчёт · 2026</span>
        <a href="#content">К началу отчёта ↑</a>
      </footer>
    </>
  );
}
