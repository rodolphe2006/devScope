"use client";
import styles from "./page.module.css";
import { RiUserSearchLine } from "react-icons/ri";

import { useState } from "react";
import { useRouter } from "next/navigation";
export default function Home() {
  const route = useRouter();
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!userName.trim()) {
      alert("Please enter a Github userName");
      return;
    }

    route.push(`/profile/${userName}`);
  }

  return (
    <main className={styles.main}>
      <div className={styles.lightRays}>
        <span className={`${styles.ray} ${styles.ray1}`} />
        <span className={`${styles.ray} ${styles.ray2}`} />
        <span className={`${styles.ray} ${styles.ray3}`} />
      </div>
      <div className={styles.hero}>
        <h1 className={styles.heroh1}>
          Discover Any GitHub{" "}
          <span className={styles.span}>Developer</span>{" "}
        </h1>
        <p className={styles.herop}>
          Search GitHub by username to explore developer profiles, repositories,
          and activity in one clean, fast interface.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSearch}>
        <div className={styles.inputWrapper}>
          <input
            placeholder='Try "octocat"...'
            type="text"
            id="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className={styles.input}
          />
          <button type="submit" disabled={loading} className={styles.button}>
            <RiUserSearchLine className={styles.icon} />
          </button>
        </div>
        <p className={styles.note}>
          Only public GitHub data is accessed. No login required.
        </p>
      </form>
    </main>
  );
}
