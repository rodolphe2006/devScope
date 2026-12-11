import { ProfileType } from "@/type/profile";

export const getGitHubUser = async (
  userName: string,
): Promise<ProfileType | null> => {
  const response = await fetch(`https://api.github.com/users/${userName}`);
  const data = await response.json();
  if (!response.ok) {
    console.log(response);
    return null;
  }
  return data;
};
