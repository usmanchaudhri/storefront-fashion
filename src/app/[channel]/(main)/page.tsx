import { FashionHome } from "@/ui/components/themes/fashion/home/fashion-home";
import { brandConfig } from "@/config/brand";

export const metadata = {
	title: brandConfig.siteName,
	description: brandConfig.description,
};

export default async function Page(props: { params: Promise<{ channel: string }> }) {
	const { channel } = await props.params;

	return <FashionHome channel={channel} />;
}
