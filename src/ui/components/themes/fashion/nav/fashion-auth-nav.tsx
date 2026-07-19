import { cookies } from "next/headers";
import { CurrentUserDocument } from "@/gql/graphql";
import { executeAuthenticatedGraphQL } from "@/lib/graphql";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { UserMenu } from "@/ui/components/nav/components/user-menu/user-menu";

function AuthNavSkeleton() {
	return (
		<div className="flex items-center gap-2">
			<span className="inline-block h-7 w-12 animate-pulse rounded-sm bg-secondary" />
			<span className="inline-block h-7 w-14 animate-pulse rounded-sm bg-secondary" />
		</div>
	);
}

export async function FashionAuthNav({ channel }: { channel: string }) {
	let hasCookies = false;
	try {
		const cookieStore = await cookies();
		hasCookies = cookieStore.getAll().length > 0;
	} catch {
		// Static generation
	}

	let user = null;
	if (hasCookies) {
		const result = await executeAuthenticatedGraphQL(CurrentUserDocument, {
			cache: "no-cache",
		});
		user = result.ok ? result.data.me : null;
	}

	if (user) {
		return <UserMenu user={user} channel={channel} />;
	}

	return (
		<div className="flex items-center gap-2">
			<LinkWithChannel href="/login" channel={channel} prefetch={false} className="fashion-auth-login">
				Log in
			</LinkWithChannel>
			<LinkWithChannel href="/signup" channel={channel} prefetch={false} className="fashion-auth-signup">
				Sign up
			</LinkWithChannel>
		</div>
	);
}

export { AuthNavSkeleton };
