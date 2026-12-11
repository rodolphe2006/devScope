import style from "./repositories.module.css";
import type { GitHubRepo } from "@/type/githubRepos";
import {
  RiArrowRightLine,
  RiGitForkLine,
  RiGitRepositoryLine,
  RiStarLine,
  RiTeamLine,
  RiUserLine,
} from "react-icons/ri";
interface Props {
  name: string;
  repos: GitHubRepo[];
}

function Repositories({ name, repos }: Props) {
  return (
    <section className={style.section}>
      <h1 className={style.h1}>
        {" "}
        <span className={style.span}>{name}'s</span> Repositories{" "}
      </h1>
      <div className={style.cardContainer}>
        {repos.map((repo) => (
          <a
            className={style.card}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            key={repo.id}
          >
            <div className={style.cardTop}>
              <span className={style.repoIcon} aria-hidden="true">
                <RiGitRepositoryLine />
              </span>
              <span className={style.updated}>
                Updated{" "}
                {new Date(repo.updated_at).toLocaleDateString(undefined, {
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <RiArrowRightLine className={style.openIcon} aria-hidden="true" />
            </div>

            <h2 className={style.repoName}>{repo.name}</h2>
            <p className={style.description}>
              {repo.description || "A little corner of code, ready to explore."}
            </p>

            <div className={style.badges}>
              <span className={style.language}>
                <span className={style.languageDot} aria-hidden="true" />
                {repo.language || "Language not specified"}
              </span>
              <span
                className={`${style.collaboration} ${
                  repo.collaboration === "collaborative"
                    ? style.team
                    : repo.collaboration === "solo"
                      ? style.solo
                      : style.unknown
                }`}
              >
                {repo.collaboration === "collaborative" ? (
                  <RiTeamLine aria-hidden="true" />
                ) : (
                  <RiUserLine aria-hidden="true" />
                )}
                {repo.collaboration === "collaborative"
                  ? "Team project"
                  : repo.collaboration === "solo"
                    ? "Solo project"
                    : "Team info unavailable"}
              </span>
            </div>

            <div className={style.cardFooter}>
              {repo.fork && <span className={style.forkTag}>Fork</span>}
              <span className={style.metric}>
                <RiStarLine aria-hidden="true" /> {repo.stargazers_count}
              </span>
              <span className={style.metric}>
                <RiGitForkLine aria-hidden="true" /> {repo.forks_count}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Repositories;
