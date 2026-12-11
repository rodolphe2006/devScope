import Link from "next/link";
import { RiArrowLeftLine, RiHome5Line } from "react-icons/ri";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.glow} />
        <span className={styles.grid} />
        <span className={`${styles.orbit} ${styles.orbitOne}`} />
        <span className={`${styles.orbit} ${styles.orbitTwo}`} />
        <span className={styles.signal} />
      </div>

      <section className={styles.content} aria-labelledby="not-found-title">
        <div className={styles.eyebrow}>
          <span className={styles.statusDot} />
          USER NOT FOUND
        </div>

        <div className={styles.number} aria-label="404">
          <span>4</span>
          <span className={styles.zero}>0</span>
          <span>4</span>
        </div>

        <h1 className={styles.title} id="not-found-title">
          Looks like you drifted <span>off the map.</span>
        </h1>
        <p className={styles.description}>
          We couldn’t find this user. Please check the username and try again.
        </p>

        <Link className={styles.homeButton} href="/">
          <RiHome5Line aria-hidden="true" />
          <span>Back to home</span>
          <RiArrowLeftLine className={styles.arrow} aria-hidden="true" />
        </Link>

        <p className={styles.footerNote}>
          <span>DEV SCOPE</span>
          <span className={styles.separator}>/</span>
          FIND YOUR WAY BACK
        </p>
      </section>
    </main>
  );
}
