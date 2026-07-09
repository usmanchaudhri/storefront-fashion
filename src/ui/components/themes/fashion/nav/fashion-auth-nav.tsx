import { cookies } from "next/headers";
import { CurrentUserDocument } from "@/gql/graphql";
import { executeAuthenticatedGraphQL } from "@/lib/graphql";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { UserMenu } from "@/ui/components/nav/components/user-menu/user-menu";

function AuthNavSkeleton() {
	return (
		<div className="flex items-center gap-1.5">
			<span className="inline-block h-8 w-14 animate-pulse rounded bg-muted" />
			<span className="inline-block h-8 w-16 animate-pulse rounded bg-muted" />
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
		<div className="flex items-center gap-1 sm:gap-1.5">
			<LinkWithChannel
				href="/login"
				channel={channel}
				prefetch={false}
				className="inline-flex h-8 items-center rounded-sm px-2.5 font-nav text-xs font-medium uppercase tracking-wide text-foreground transition-colors hover:bg-accent hover:text-accent-foreground sm:px-3"
			>
				Log in
			</LinkWithChannel>
			<LinkWithChannel
				href="/signup"
				channel={channel}
				prefetch={false}
				className="inline-flex h-8 items-center rounded-sm bg-primary px-3 font-nav text-xs font-medium uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90 sm:px-3.5"
			>
				Sign up
			</LinkWithChannel>
		</div>
	);
}

export { AuthNavSkeleton };
