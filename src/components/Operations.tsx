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
      className={styles.section}
      aria-labelledby="operations-title"
    >
      <div className={styles.sectionHeading}>
        <div>
          <h2 id="operations-title">Нагрузка и скорость обработки</h2>
          <p>Вечерняя концентрация потока и текущий процесс ответа</p>
        </div>
        <span className={styles.sectionMeta}>
          Отдел работает 7 дней в неделю
        </span>
      </div>
      <div className={styles.operationsGrid}>
        <article className={`${styles.panel} ${styles.eveningPanel}`}>
          <h3>
            <span className={styles.iconBox}>
              <Moon size={18} aria-hidden="true" />
            </span>
            Вечерний поток
          </h3>
          <div className={styles.eveningBody}>
            <div className={styles.donut}>
              <svg viewBox="0 0 160 160" aria-hidden="true">
                <circle className={styles.donutBase} cx="80" cy="80" r="64" />
                <circle
                  className={styles.donutValue}
                  cx="80"
                  cy="80"
                  r="64"
                  pathLength="100"
                  strokeDasharray={`${d.eveningShare} ${100 - d.eveningShare}`}
                />
              </svg>
              <strong>
                {d.eveningShare}
                <span>%</span>
              </strong>
            </div>
            <div>
              <b>
                {d.eveningStart}–{d.eveningEnd}
              </b>
              <p>главное окно входящего потока</p>
              <div className={styles.legend}>
                <span>
                  <i />
                  {d.eveningShare}% вечером
                </span>
                <span>
                  <i />
                  {100 - d.eveningShare}% в другое время
                </span>
              </div>
            </div>
          </div>
          <small>
            Пик запуска обычно длится {d.peakDays} дня. Почасовое распределение
            оставшихся 36% неизвестно.
          </small>
        </article>
        <article className={`${styles.panel} ${styles.speedPanel}`}>
          <div className={styles.panelHeading}>
            <h3>
              <span className={styles.iconBox}>
                <Clock3 size={18} aria-hidden="true" />
              </span>
              Скорость первого ответа
            </h3>
            <span className={styles.attentionTag}>Требует внимания</span>
          </div>
          <div className={styles.responseHero}>
            <strong>{d.response.median}</strong>
            <span>медиана первого касания</span>
          </div>
          <div className={styles.responseRows}>
            {[
              ["За 15 минут", d.response.within15],
              ["За 3 рабочих часа", d.response.within3h],
              ["Сначала только автоматика", d.response.automation],
            ].map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <span className={styles.responseTrack}>
                  <span
                    style={{ transform: `scaleX(${Number(value) / 100})` }}
                  />
                </span>
                <b>{value}%</b>
              </div>
            ))}
          </div>
          <small>
            Доли пересекаются. Ответ за 15 минут может входить в ответ за 3
            часа. Человек после автоматики подключается позже или не
            подключается.
          </small>
        </article>
        <article className={`${styles.panel} ${styles.teamPanel}`}>
          <div className={styles.panelHeading}>
            <h3>
              <span className={styles.iconBox}>
                <Headphones size={18} aria-hidden="true" />
              </span>
              Команда подрядчика
            </h3>
            <span className={styles.unit}>
              на менеджера в день, если не указано иное
            </span>
          </div>
          <dl className={styles.teamMetrics}>
            {[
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
            ].map(([Icon, label, value, unit]) => {
              const MetricIcon = Icon as typeof Users;
              return (
                <div key={String(label)}>
                  <dt>
                    <MetricIcon size={15} aria-hidden="true" />
                    {String(label)}
                  </dt>
                  <dd>
                    {String(value)}
                    <span>{String(unit)}</span>
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className={styles.teamNote}>
            <b>≈ {f(d.team.shift * d.team.activityHours, 0)} ч</b>{" "}
            зафиксированной активности команды в день. Активность и полезная
            работа — разные показатели; сравнение с потребностью в{" "}
            {d.demandHours} ч не доказывает избыток мощности.
          </p>
        </article>
      </div>
      <p className={styles.sectionNote}>
        Нужно пересмотреть распределение смен и процессы обработки. Одной
        численностью задержку ответа объяснить нельзя.
      </p>
    </section>
  );
}
