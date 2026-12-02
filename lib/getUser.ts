import { GitHubUser } from "@/types";

export default async function getUser(accessToken: string): Promise<GitHubUser> {
    const res = await fetch("https://api.github.com/user", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/vnd.github+json",
        },
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`GitHub user request failed with status ${res.status}`);
    }

    const data = await res.json();

    return {
        login: data.login,
        name: data.name,
        avatar_url: data.avatar_url,
        html_url: data.html_url,
        public_repos: data.public_repos,
    };
}
