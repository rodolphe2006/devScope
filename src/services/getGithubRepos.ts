import { GitHubRepo } from "@/type/githubRepos";

export async function getGitHubRepos(username: string): Promise<GitHubRepo[]> {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos`,
  );

  if (!response.ok) {
    return [];
  }

  const repos: GitHubRepo[] = await response.json();

  return Promise.all(
    repos.map(async (repo) => {
      const contributorsResponse = await fetch(
        `https://api.github.com/repos/${repo.full_name}/contributors?per_page=2`,
      );

      if (!contributorsResponse.ok) {
        return {
          ...repo,
          collaboration: "unknown" as const,
        };
      }

      try {
        const contributors = await contributorsResponse.json();

        return {
          ...repo,
          collaboration:
            contributors.length > 1
              ? ("collaborative" as const)
              : ("solo" as const),
        };
      } catch {
        return {
          ...repo,
          collaboration: "unknown" as const,
        };
      }
    }),
  );
}
