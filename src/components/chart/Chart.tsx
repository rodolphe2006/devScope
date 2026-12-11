import style from "./chart.module.css";

import type { GitHubRepo } from "@/type/githubRepos";
import { groupCommitByMonth } from "@/services/groupCommitByMonth";
import { getRepoGrowth } from "@/utils/getRepoGrowth";
import DrawChart from "../DrawChart/DrawChart";
interface Props {
  repos: GitHubRepo[];
}
async function Chart({ repos }: Props) {
  const data = getRepoGrowth(repos);
  console.log(data);
  return (
    <section className={style.section}>
      <div className={style.div}>
        <h1 className={style.sectionTitle}>Repository growth</h1>

        <p className={style.p}>
          A yearly overview of the repositories created throughout this
          developer's journey.
        </p>
      </div>

      <DrawChart data={data} />
    </section>
  );
}

export default Chart;
