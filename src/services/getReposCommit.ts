import { GitHubCommit } from "@/type/gitHubCommit";

export const getReposCommit = async (
  owner: string,
  repo: string,
  userName: string,
): Promise<GitHubCommit[]> => {
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/commits?author=${userName}&per_page=100`,
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      cache: "no-store",
    },
  );
  const data = await response.json();

  if (!response) {
    return [];
  }
  console.log(data);
  return data;
};
