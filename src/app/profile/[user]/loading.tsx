import styles from "./style.module.css";

export default function Loading() {
  return (
    <main className={styles.loading}>
      <div className={styles.profile}>
        <div className={styles.loader}>
          <div className={styles.circle}></div>
          <div className={styles.circleInner}></div>
        </div>

        <p className={styles.text}>
          Searching profile<span className={styles.dots}>...</span>
        </p>
      </div>
    </main>
  );
}
