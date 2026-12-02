import getAccessToken from "@/lib/getAccessToken";
import getUser from "@/lib/getUser";
import Profile from "@/components/Profile";
import Link from "next/link";

//ssr
export const dynamic = "force-dynamic";

export default async function CallbackPage({
    searchParams,
}: PageProps<"/callback">) {
    const { code } = await searchParams;

    if (typeof code !== "string") {
        return (
            <main className="p-8">
                <p>No authorization code was provided.</p>
                <Link href="/" className="underline">Back to sign in</Link>
            </main>
        );
    }

    const accessToken = await getAccessToken(code);
    const user = await getUser(accessToken);



    
    return (
        <main className="p-8">
            <Profile user={user}/>
            <p className="mt-4">
                <Link href="/" className="underline">Sign out</Link>
            </p>
        </main>
    );
}
