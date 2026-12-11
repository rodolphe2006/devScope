export type GitHubRepo = {
  id: number;
  name: string;

  full_name: string;

  owner: {
    login: string;
    avatar_url: string;
  };

  description: string | null;

  html_url: string;

  language: string | null;

  collaboration: "solo" | "collaborative" | "unknown";

  stargazers_count: number;

  forks_count: number;

  watchers_count: number;

  open_issues_count: number;

  created_at: string;

  updated_at: string;

  pushed_at: string;

  private: boolean;

  fork: boolean;
};
