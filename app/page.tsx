import SignInLink from "@/components/SignInLink";

export const dynamic = "force-dynamic";

export default function Home() {
    const clientId = process.env.GITHUB_CLIENT_ID;
    const redirectUri = process.env.OAUTH_REDIRECT_URI;

    const authorizeUrl =
        "https://github.com/login/oauth/authorize" +
        `?client_id=${clientId}` +
        `&redirect_uri=${encodeURIComponent(redirectUri ?? "")}` +
        "&scope=read:user";

    return (
        <main className="p-8">
            <h1 className="text-2xl mb-4">OAuth Demo</h1>
            <SignInLink href={authorizeUrl} />
        </main>
    );
}
