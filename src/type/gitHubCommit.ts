export type GitHubCommit = {
    sha: string;
  
    html_url: string;
  
    commit: {
      author: {
        name: string;
        email: string;
        date: string;
      };
  
      committer: {
        name: string;
        email: string;
        date: string;
      };
  
      message: string;
    };
  
    author: {
      login: string;
      avatar_url: string;
      html_url: string;
    } | null;
  
    committer: {
      login: string;
      avatar_url: string;
      html_url: string;
    } | null;
  };