import { ShieldCheck, SearchCheck, BadgeCheck } from "lucide-react";

const steps = [
	{
		icon: ShieldCheck,
		title: "Escrow holds your money",
		body: "When you win, BidBox locks funds until the container arrives in Pakistan — not before quality clears.",
	},
	{
		icon: SearchCheck,
		title: "Independent inspection",
		body: "A partner inspector checks grade, packing, and photos against the listing. No certificate, no payout.",
	},
	{
		icon: BadgeCheck,
		title: "Certificate → release",
		body: "Pass = vendor paid. Fail = we mediate. You bid knowing the deal only closes when goods check out.",
	},
] as const;

export function BidBoxTrustStrip() {
	return (
		<section id="escrow" className="scroll-mt-28 border-t border-[#e8ebe6] bg-[#0f1419] py-14 sm:py-16">
			<div className="container-content">
				<div className="max-w-2xl">
					<p className="text-sm font-semibold text-[#3dd68c]">Why bidding feels safe</p>
					<h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
						Bid hard. Escrow keeps it fair.
					</h2>
					<p className="mt-3 text-base leading-relaxed text-white/70">
						The fun is competing for the lot. The trust layer is why you can click Place bid without
						second-guessing.
					</p>
				</div>

				<div className="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-6">
					{steps.map((step) => (
						<div
							key={step.title}
							className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7"
						>
							<span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a7a3a] text-white">
								<step.icon className="h-5 w-5" aria-hidden />
							</span>
							<h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-white/65 sm:text-base">{step.body}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
