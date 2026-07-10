import { FashionHeader } from "./themes/fashion/header";

export async function Header({ channel }: { channel: string }) {
	return <FashionHeader channel={channel} />;
}
