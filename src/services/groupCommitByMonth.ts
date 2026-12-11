import { GitHubCommit } from "@/type/gitHubCommit";

export function groupCommitByMonth(commits: GitHubCommit[]) {
  const months = new Map<string, number>();

  commits.forEach((commit) => {
    const month = new Date(commit.commit.author.date).toLocaleString("en-US", {
      month: "short",
    });

    months.set(month, (months.get(month) ?? 0) + 1);
  });

  return Array.from(months.entries()).map(([month, commits]) => ({
    month,
    commits,
  }));
}
