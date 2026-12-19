import {
  Clock3,
  Moon,
  Headphones,
  Phone,
  MessageSquare,
  Users,
} from "lucide-react";
import { source as d, format as f } from "../analytics";
import styles from "../App.module.css";
export default function Operations() {
  return (
    <section
      id="operations"
      className={styles["report-section"]}
      aria-labelledby="operations-title"
    >
      <div className={styles["report-section__heading"]}>
        <div>
          <h2 className={styles["report-section__title"]} id="operations-title">
            Нагрузка и скорость обработки
          </h2>
          <p className={styles["report-section__description"]}>
            Вечерняя концентрация потока и текущий процесс ответа
          </p>
        </div>
        <span className={styles["report-section__meta"]}>
          Отдел работает 7 дней в неделю
        </span>
      </div>
      <div className={styles["operations"]}>
        <article
          className={`${styles["analytics-card"]} ${styles["evening-flow"]}`}
        >
          <h3 className={styles["analytics-card__title"]}>
            <span className={styles["icon-badge"]}>
              <Moon size={18} aria-hidden="true" />
            </span>
            Вечерний поток
          </h3>
          <div className={styles["evening-flow__body"]}>
            <div className={styles["donut"]}>
              <svg
                className={styles["donut__svg"]}
                viewBox="0 0 160 160"
                aria-hidden="true"
              >
                <circle
                  className={`${styles["donut__segment--remainder"]} ${styles["donut__segment"]}`}
                  cx="80"
                  cy="80"
                  r="64"
                />
                <circle
                  className={`${styles["donut__segment--evening"]} ${styles["donut__segment"]}`}
                  cx="80"
                  cy="80"
                  r="64"
                  pathLength="100"
                  strokeDasharray={`${d.eveningShare} ${100 - d.eveningShare}`}
                />
              </svg>
              <strong className={styles["donut__value"]}>
                {d.eveningShare}
                <span className={styles["donut__unit"]}>%</span>
              </strong>
            </div>
            <div className={styles["evening-flow__details"]}>
              <b className={styles["evening-flow__time"]}>
                {d.eveningStart}–{d.eveningEnd}
              </b>
              <p className={styles["evening-flow__description"]}>
                главное окно входящего потока
              </p>
              <div className={styles["chart-legend"]}>
                <span className={styles["chart-legend__item"]}>
                  <i className={styles["chart-legend__marker"]} />
                  {d.eveningShare}% вечером
                </span>
                <span className={styles["chart-legend__item"]}>
                  <i
                    className={`${styles["chart-legend__marker"]} ${styles["chart-legend__marker--remainder"]}`}
                  />
                  {100 - d.eveningShare}% в другое время
                </span>
              </div>
            </div>
          </div>
          <small className={styles["evening-flow__note"]}>
            Пик запуска обычно длится {d.peakDays} дня. Почасовое распределение
            оставшихся 36% неизвестно.
          </small>
        </article>
        <article
          className={`${styles["analytics-card"]} ${styles["response-time"]}`}
        >
          <div className={styles["analytics-card__heading"]}>
            <h3 className={styles["analytics-card__title"]}>
              <span className={styles["icon-badge"]}>
                <Clock3 size={18} aria-hidden="true" />
              </span>
              Скорость первого ответа
            </h3>
            <span className={styles["response-time__badge"]}>
              Требует внимания
            </span>
          </div>
          <div className={styles["response-time__summary"]}>
            <strong className={styles["response-time__median"]}>
              {d.response.median}
            </strong>
            <span className={styles["response-time__label"]}>
              медиана первого касания
            </span>
          </div>
          <div className={styles["response-time__rows"]}>
            {[
              {
                label: "За 15 минут",
                value: d.response.within15,
                automated: false,
              },
              {
                label: "За 3 рабочих часа",
                value: d.response.within3h,
                automated: false,
              },
              {
                label: "Сначала только автоматика",
                value: d.response.automation,
                automated: true,
              },
            ].map(({ label, value, automated }) => (
              <div className={styles["response-time__row"]} key={label}>
                <span className={styles["response-time__row-label"]}>
                  {label}
                </span>
                <span className={styles["response-time__track"]}>
                  <span
                    className={`${styles["response-time__fill"]} ${automated ? styles["response-time__fill--automation"] : ""}`}
                    style={{ transform: `scaleX(${value / 100})` }}
                  />
                </span>
                <b
                  className={`${styles["response-time__value"]} ${automated ? styles["response-time__value--automation"] : ""}`}
                >
                  {value}%
                </b>
              </div>
            ))}
          </div>
          <small className={styles["response-time__note"]}>
            Доли пересекаются. Ответ за 15 минут может входить в ответ за 3
            часа. Человек после автоматики подключается позже или не
            подключается.
          </small>
        </article>
        <article
          className={`${styles["analytics-card"]} ${styles["contractor-team"]}`}
        >
          <div className={styles["analytics-card__heading"]}>
            <h3 className={styles["analytics-card__title"]}>
              <span className={styles["icon-badge"]}>
                <Headphones size={18} aria-hidden="true" />
              </span>
              Команда подрядчика
            </h3>
            <span className={styles["analytics-card__unit"]}>
              на менеджера в день, если не указано иное
            </span>
          </div>
          <dl className={styles["contractor-team__metrics"]}>
            {(
              [
                [Users, "В штате", d.team.staff, "менеджеров"],
                [Users, "В среднем в смене", f(d.team.shift), "менеджера"],
                [Phone, "Попыток звонка", d.team.calls, "попыток"],
                [MessageSquare, "Сообщений", d.team.messages, "сообщений"],
                [
                  Phone,
                  "Телефонная активность",
                  d.team.phoneMinutes,
                  "минут, включая гудки",
                ],
                [
                  Clock3,
                  "Зафиксированная активность",
                  f(d.team.activityHours),
                  "часа",
                ],
              ] as const
            ).map(([MetricIcon, label, value, unit]) => (
              <div className={styles["contractor-team__metric"]} key={label}>
                <dt className={styles["contractor-team__label"]}>
                  <MetricIcon size={15} aria-hidden="true" />
                  {label}
                </dt>
                <dd className={styles["contractor-team__value"]}>
                  {value}
                  <span className={styles["contractor-team__unit"]}>
                    {unit}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className={styles["contractor-team__note"]}>
            <b className={styles["contractor-team__emphasis"]}>
              ≈ {f(d.team.shift * d.team.activityHours, 0)} ч
            </b>{" "}
            зафиксированной активности команды в день. Активность и полезная
            работа — разные показатели; сравнение с потребностью в{" "}
            {d.demandHours} ч не доказывает избыток мощности.
          </p>
        </article>
      </div>
      <p className={styles["report-section__note"]}>
        Нужно пересмотреть распределение смен и процессы обработки. Одной
        численностью задержку ответа объяснить нельзя.
      </p>
    </section>
  );
}
