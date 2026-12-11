import { getGitHubUser } from "@/services/getGitHubUser";
import { getGitHubRepos } from "@/services/getGithubRepos";
import { notFound } from "next/navigation";
import Profile from "@/components/Profile/Profile";
import Chart from "@/components/chart/Chart";
import Repositories from "@/components/Repositories/Repositories";
import { GitHubApiError } from "@/services/githubApi";
import type { ProfileType } from "@/type/profile";

type PageProps = {
  params: Promise<{
    user: string;
  }>;
};

async function Page({ params }: PageProps) {
  const { user } = await params;

  if (!user) {
    notFound();
  }

  const profilePromise = getGitHubUser(user).catch((error: unknown) => {
    if (error instanceof GitHubApiError && error.status === 404) {
      notFound();
    }

    throw error;
  });

  const [profile, repos]: [
    ProfileType | null,
    Awaited<ReturnType<typeof getGitHubRepos>>,
  ] = await Promise.all([profilePromise, getGitHubRepos(user)]);
  if (!profile) {
    notFound();
  }

  return (
    <>
      <Profile profile={profile} /> <Chart repos={repos} />{" "}
      <Repositories name={user} repos={repos} />
    </>
  );
}

export default Page;
