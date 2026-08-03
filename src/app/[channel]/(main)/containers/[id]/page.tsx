import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBidBoxContainer } from "@/config/bidbox/containers";
import { formatPageTitle } from "@/config/brand";
import { BidBoxContainerDetail } from "@/ui/components/bidbox/bidbox-container-detail";

type Props = {
	params: Promise<{ channel: string; id: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
	const { id } = await props.params;
	const container = getBidBoxContainer(id);
	if (!container) {
		return { title: formatPageTitle("Container") };
	}
	return {
		title: formatPageTitle(container.title),
		description: container.description,
	};
}

export default async function ContainerPage(props: Props) {
	const { channel, id } = await props.params;
	const container = getBidBoxContainer(id);
	if (!container) {
		notFound();
	}

	return <BidBoxContainerDetail container={container} channel={channel} />;
}
