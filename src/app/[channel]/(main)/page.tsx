import { BidBoxHome } from "@/ui/components/bidbox/bidbox-home";
import { brandConfig } from "@/config/brand";

export const metadata = {
	title: brandConfig.siteName,
	description: brandConfig.description,
};

export default async function Page(props: { params: Promise<{ channel: string }> }) {
	const { channel } = await props.params;

	return <BidBoxHome channel={channel} />;
}
