import { BidBoxMarketProvider } from "./bidbox-market-context";
import { BidBoxLiveTicker } from "./bidbox-live-ticker";
import { BidBoxMarketGrid } from "./bidbox-market-grid";
import { BidBoxTrustStrip } from "./bidbox-trust-strip";
import { BidBoxHowItWorks } from "./bidbox-how-it-works";

type Props = {
	channel: string;
};

/**
 * BidBox home — Polymarket-inspired market board optimized for clothing-container auctions.
 * Hierarchy: what it is → live activity → featured markets → full board → trust.
 */
export function BidBoxHome({ channel }: Props) {
	return (
		<BidBoxMarketProvider>
			<div className="bidbox-home bg-[#f7f8f6]">
				{/* Instant product read */}
				<section className="border-b border-[#e8ebe6] bg-white">
					<div className="container-content py-8 sm:py-10">
						<div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
							<div className="max-w-2xl">
								<p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1a7a3a]">
									<span className="relative flex h-2 w-2">
										<span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1a7a3a] opacity-60" />
										<span className="relative inline-flex h-2 w-2 rounded-full bg-[#1a7a3a]" />
									</span>
									Live clothing-container auctions
								</p>
								<h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0f1419] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
									Bid on full containers.
									<br className="hidden sm:block" />
									Highest bid wins.
								</h1>
								<p className="mt-4 max-w-xl text-base leading-relaxed text-[#3d3d3d]">
									Graded clothing lots shipping to Pakistan. Place your bid in PKR — BidBox holds winning
									funds in escrow until delivery and third-party inspection.
								</p>
							</div>

							<div className="flex flex-wrap gap-3 sm:gap-4">
								<a
									href="#markets"
									className="inline-flex items-center justify-center rounded-xl bg-[#1a7a3a] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(26,122,58,0.28)] transition hover:bg-[#156b32] hover:shadow-[0_6px_18px_rgba(26,122,58,0.35)]"
								>
									Browse live markets
								</a>
								<a
									href="#how-it-works"
									className="inline-flex items-center justify-center rounded-xl border border-[#d8dcd6] bg-white px-6 py-3.5 text-sm font-semibold text-[#0f1419] transition hover:border-[#0f1419]"
								>
									How escrow works
								</a>
							</div>
						</div>

						{/* Trust chips — instant comprehension */}
						<ul className="mt-8 flex flex-wrap gap-2.5 border-t border-[#eee] pt-6">
							{(
								[
									"Highest bid wins",
									"Escrow until inspection",
									"Ships to Pakistan",
									"Grade A / B / C lots",
								] as const
							).map((label) => (
								<li
									key={label}
									className="rounded-full border border-[#e5e8e2] bg-[#f7f8f6] px-3.5 py-1.5 text-sm font-medium text-[#2d2d2d]"
								>
									{label}
								</li>
							))}
						</ul>
					</div>
				</section>

				<BidBoxLiveTicker />
				<BidBoxMarketGrid channel={channel} />
				<BidBoxHowItWorks />
				<BidBoxTrustStrip />
			</div>
		</BidBoxMarketProvider>
	);
}
