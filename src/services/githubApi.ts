export class GitHubApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(`GitHub API error (${status}): ${message}`);
    this.name = "GitHubApiError";
  }
}

export function getGitHubApiOptions() {
  const token = process.env.GITHUB_TOKEN;

  return {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    next: { revalidate: 600 },
  };
}

export async function parseGitHubResponse<T>(response: Response): Promise<T> {
  const data: unknown = await response.json();

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
        ? data.message
        : response.statusText;

    throw new GitHubApiError(response.status, message);
  }

  return data as T;
}
