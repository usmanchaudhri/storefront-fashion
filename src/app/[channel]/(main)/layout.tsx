import { type ReactNode, Suspense } from "react";
import { Footer } from "@/ui/components/footer";
import { Header } from "@/ui/components/header";
import { CartProvider, CartDrawerWrapper } from "@/ui/components/cart";
import { ChatAssistantShell } from "@/app/[channel]/(main)/chat/chat-assistant-shell";
import { resolveBrandConfig } from "@/lib/theme-brand";
import { isFashionTheme } from "@/lib/theme";
import { FashionMicroInteractions } from "@/ui/components/themes/fashion/fashion-micro-interactions";

const brandConfig = resolveBrandConfig();

export const metadata = {
	title: brandConfig.siteName,
	description: brandConfig.description,
};

export default function RootLayout(props: { children: ReactNode; params: Promise<{ channel: string }> }) {
	return (
		<CartProvider>
			<Suspense fallback={<MainLayoutSkeleton />}>
				<MainLayout params={props.params}>{props.children}</MainLayout>
			</Suspense>
		</CartProvider>
	);
}

async function MainLayout({
	params,
	children,
}: {
	params: Promise<{ channel: string }>;
	children: ReactNode;
}) {
	const { channel } = await params;
	const fashion = isFashionTheme();
	const mainMinHeight = fashion ? "min-h-[calc(100dvh-var(--chrome-offset))]" : "min-h-[calc(100dvh-64px)]";

	return (
		<>
			<Header channel={channel} />
			<div className={`flex ${mainMinHeight} flex-col`}>
				<main className="flex-1">
					<Suspense fallback={null}>{children}</Suspense>
				</main>
				<Suspense fallback={<footer className="h-16 bg-foreground" aria-hidden="true" />}>
					<Footer channel={channel} />
				</Suspense>
			</div>
			<Suspense fallback={null}>
				<CartDrawerWrapper channel={channel} />
			</Suspense>
			{fashion ? <FashionMicroInteractions channel={channel} /> : null}
			<ChatAssistantShell channel={channel} />
		</>
	);
}

function MainLayoutSkeleton() {
	const fashion = isFashionTheme();
	return (
		<>
			<header
				className="sticky top-0 z-40 border-b border-border bg-white"
				style={fashion ? { minHeight: "var(--header-height)" } : { height: "4rem" }}
				aria-hidden="true"
			/>
			<div
				className={`flex flex-col ${
					fashion ? "min-h-[calc(100dvh-var(--chrome-offset))]" : "min-h-[calc(100dvh-64px)]"
				}`}
			>
				<main className="flex-1" />
				<footer className="h-16 bg-foreground" aria-hidden="true" />
			</div>
		</>
	);
}
