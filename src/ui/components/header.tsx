import { isFashionTheme } from "@/lib/theme";
import { DefaultHeader } from "./header/default-header";
import { FashionHeader } from "./themes/fashion/header";

export async function Header({ channel }: { channel: string }) {
	if (isFashionTheme()) {
		return <FashionHeader channel={channel} />;
	}
	return <DefaultHeader channel={channel} />;
}
