import { GitHubRepo } from "@/type/githubRepos";

export const getRepoGrowth = (repos: GitHubRepo[]) => {
  const growth: Record<
    string,
    {
      repositories: number;
      names: string[];
    }
  > = {};

  repos.forEach((repo) => {
    const year = new Date(repo.created_at).getFullYear().toString();

    if (!growth[year]) {
      growth[year] = {
        repositories: 0,
        names: [],
      };
    }

    growth[year].repositories += 1;
    growth[year].names.push(repo.name);
  });

  return Object.entries(growth).map(([year, data]) => ({
    year,
    repositories: data.repositories,
    names: data.names,
  }));
};
