import { FashionFooter } from "./themes/fashion/footer";

export async function Footer({ channel }: { channel: string }) {
	return <FashionFooter channel={channel} />;
}
