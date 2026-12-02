import Image from "next/image";
import { GitHubUser } from "@/types";

export default function Profile({ user }: { user: GitHubUser }) {
    return (
        <div>
            <Image
                src={user.avatar_url}
                alt={`${user.login} avatar`}
                width={100}
                height={100}
            />
            <h2 className="text-xl mt-2">{user.name ?? user.login}</h2>
            <p>@{user.login}</p>
            <p>{user.public_repos} public repositories</p>
            <a href={user.html_url} className="underline">View GitHub profile</a>
        </div>
    );
}
