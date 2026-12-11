import Image from "next/image";
import { ProfileType } from "@/type/profile";
import style from "./profile.module.css";
interface Props {
  profile: ProfileType;
}

function Profile({ profile }: Props) {
  function formatNumber(num: number) {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1).replace(".0", "")}k`;
    }

    return num.toString();
  }
  const stats = [
    {
      title: "Followers",
      value: formatNumber(profile.followers),
    },
    {
      title: "Following",
      value: formatNumber(profile.following),
    },
    {
      title: "Repositories",
      value: formatNumber(profile.public_repos),
    },
  ];

  return (
    <main className={style.main}>
      <div>
        <div className={style.bgImage}></div>
        <div className={style.about}>
          <div className={style.avatar}>
            <Image
              src={profile.avatar_url}
              alt={`${profile.login}'s avatar`}
              width={100}
              height={100}
              priority
              className={style.avatarImage}
            />
          </div>

          <div className={style.names}>
            <h1 className={style.login}>{profile.login}</h1>
            {profile.name && <p className={style.name}>{profile.name}</p>}
          </div>
          {profile.bio ? (
            <p className={style.bio}>{profile.bio}</p>
          ) : (
            <p className={style.nobio}>No bio available</p>
          )}

          <div className={style.stats}>
            {stats.map((stat) => (
              <div key={stat.title} className={style.stat}>
                <h3 className={style.h3}>{stat.title}</h3>
                <span className={style.value}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Profile;
