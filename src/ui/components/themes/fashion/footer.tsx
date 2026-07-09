import { Facebook, Instagram, Twitter } from "lucide-react";
import { LinkWithChannel } from "@/ui/atoms/link-with-channel";
import { ChannelSelect } from "@/ui/components/channel-select";
import { ChannelsListDocument } from "@/gql/graphql";
import { executePublicGraphQL } from "@/lib/graphql";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import { fashionBrandConfig } from "@/config/themes/fashion/brand";
import { fashionFooterCompanyLinks, fashionFooterSupportLinks } from "@/config/themes/fashion/footer";
import { resolveCopyrightText } from "@/lib/theme-brand";
import { FashionLogo } from "./fashion-logo";

const footerLinkClass =
	"text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground sm:text-sm";

async function getChannels() {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.channels);

	if (!process.env.SALEOR_APP_TOKEN) {
		return null;
	}

	const result = await executePublicGraphQL(ChannelsListDocument, {
		headers: {
			Authorization: `Bearer ${process.env.SALEOR_APP_TOKEN}`,
		},
	});

	return result.ok ? result.data : null;
}

function SocialLinks() {
	const { social } = fashionBrandConfig;
	const items = [
		{ href: social.facebook, label: "Facebook", icon: Facebook },
		{ href: social.twitter, label: "Twitter", icon: Twitter },
		{ href: social.instagram, label: "Instagram", icon: Instagram },
	] as const;

	return (
		<ul className="flex items-center gap-4">
			{items.map(({ href, label, icon: Icon }) => (
				<li key={label}>
					<a
						href={href}
						target="_blank"
						rel="noopener noreferrer nofollow"
						className="text-muted-foreground transition-colors duration-200 hover:text-brand-orange"
						aria-label={label}
					>
						<Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden />
					</a>
				</li>
			))}
		</ul>
	);
}

export async function FashionFooter({ channel }: { channel: string }) {
	const channels = await getChannels();
	const copyrightYear = Number(process.env.NEXT_PUBLIC_COPYRIGHT_YEAR ?? "2026");
	const { contact } = fashionBrandConfig;

	return (
		<footer className="fashion-footer pb-24 sm:pb-12">
			<div className="container-content py-10 lg:py-12">
				<div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
					<div className="lg:col-span-4">
						<FashionLogo channel={channel} variant="footer" />
						<p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground sm:text-sm">
							{fashionBrandConfig.tagline}
						</p>
						<div className="mt-6">
							<SocialLinks />
						</div>
					</div>

					<div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
						<div>
							<h3 className="mb-4 font-nav text-xs font-medium uppercase tracking-[0.15em] text-foreground">
								Shop
							</h3>
							<ul className="space-y-2.5">
								{fashionFooterCompanyLinks.map((item) => (
									<li key={item.href}>
										<LinkWithChannel
											href={item.href}
											channel={channel}
											prefetch={false}
											className={footerLinkClass}
										>
											{item.name}
										</LinkWithChannel>
									</li>
								))}
							</ul>
						</div>

						<div>
							<h3 className="mb-4 font-nav text-xs font-medium uppercase tracking-[0.15em] text-foreground">
								Support
							</h3>
							<ul className="space-y-2.5">
								{fashionFooterSupportLinks.map((item) => (
									<li key={item.href}>
										<LinkWithChannel
											href={item.href}
											channel={channel}
											prefetch={false}
											className={footerLinkClass}
										>
											{item.name}
										</LinkWithChannel>
									</li>
								))}
							</ul>
						</div>

						<div className="col-span-2 sm:col-span-1">
							<h3 className="mb-4 font-nav text-xs font-medium uppercase tracking-[0.15em] text-foreground">
								Contact
							</h3>
							<ul className="space-y-2.5 text-sm text-muted-foreground">
								<li>
									<a
										href={`tel:${contact.phone.replace(/\D/g, "")}`}
										className="text-foreground transition-colors hover:text-brand-orange"
									>
										{contact.phone}
									</a>
								</li>
								<li>{contact.hours}</li>
								{contact.addressLines.map((line) => (
									<li key={line}>{line}</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				{channels?.channels ? (
					<div className="mt-10 border-t border-border pt-8 text-muted-foreground">
						<label className="flex flex-wrap items-center gap-2 text-sm">
							<span>Currency</span>
							<ChannelSelect channels={channels.channels} />
						</label>
					</div>
				) : null}

				<div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
					<p className="text-xs text-muted-foreground">{resolveCopyrightText(copyrightYear)}</p>
					<p className="font-nav text-xs tracking-wide text-muted-foreground">
						Pre-loved · Curated · Sustainable
					</p>
				</div>
			</div>
		</footer>
	);
}
