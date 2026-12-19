import styles from "../App.module.css";

type BrandProps = {
  showDescriptor?: boolean;
  compact?: boolean;
};

export default function Brand({
  showDescriptor = false,
  compact = false,
}: BrandProps) {
  return (
    <a
      className={`${styles["brand"]} ${compact ? styles["brand--compact"] : ""}`}
      href="#"
    >
      <svg
        className={styles["brand__mark"]}
        viewBox="0 0 32 36"
        aria-hidden="true"
      >
        <path
          d="M4 30V6l24 24V6"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <path
          d="M12 5h8M12 31h8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
      NovaSkill
      {showDescriptor && (
        <span className={styles["brand__descriptor"]}>Аналитика продаж</span>
      )}
    </a>
  );
}
