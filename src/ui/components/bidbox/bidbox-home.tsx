import { BidBoxMarketProvider } from "./bidbox-market-context";
import { BidBoxMarketGrid } from "./bidbox-market-grid";
import { BidBoxTrustStrip } from "./bidbox-trust-strip";
import { BidBoxHowItWorks } from "./bidbox-how-it-works";

type Props = {
	channel: string;
};

/**
 * BidBox home — Polymarket-inspired market board for clothing-container auctions.
 * Hierarchy: market board → how it works → trust.
 */
export function BidBoxHome({ channel }: Props) {
	return (
		<BidBoxMarketProvider>
			<div className="bidbox-home bg-[#f7f8f6]">
				<BidBoxMarketGrid channel={channel} />
				<BidBoxHowItWorks />
				<BidBoxTrustStrip />
			</div>
		</BidBoxMarketProvider>
	);
}
