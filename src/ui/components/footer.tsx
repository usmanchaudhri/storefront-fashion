import { isFashionTheme } from "@/lib/theme";
import { Footer as DefaultFooter } from "./footer/default-footer";
import { FashionFooter } from "./themes/fashion/footer";

export async function Footer({ channel }: { channel: string }) {
	if (isFashionTheme()) {
		return <FashionFooter channel={channel} />;
	}
	return <DefaultFooter channel={channel} />;
}
