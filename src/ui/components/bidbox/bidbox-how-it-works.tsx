const steps = [
	{
		n: "1",
		title: "Pick a container",
		body: "Browse graded clothing lots by origin, grade, and packing — every listing ships to Pakistan.",
	},
	{
		n: "2",
		title: "Place your bid",
		body: "Compete live. Current bid, heat, and countdown show who’s winning — highest bid takes the container.",
	},
	{
		n: "3",
		title: "Win with escrow",
		body: "BidBox holds funds until delivery + third-party inspection. Certificate clears → vendor gets paid.",
	},
] as const;

export function BidBoxHowItWorks() {
	return (
		<section id="how-it-works" className="scroll-mt-28 border-t border-[#e8ebe6] bg-white py-14 sm:py-16">
			<div className="container-content">
				<div className="max-w-2xl">
					<p className="text-sm font-semibold text-[#1a7a3a]">How it works</p>
					<h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0f1419] sm:text-3xl">
						Three steps from market to sealed deal
					</h2>
					<p className="mt-3 text-base leading-relaxed text-[#3d3d3d]">
						Built like a live trading board — simple enough to bid in seconds, serious enough for wholesale
						lots.
					</p>
				</div>

				<ol className="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-6">
					{steps.map((step, i) => (
						<li key={step.n} className="relative rounded-2xl border border-[#e4e7e1] bg-[#f7f8f6] p-6 sm:p-7">
							{i < steps.length - 1 && (
								<span
									className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-px w-6 -translate-y-1/2 bg-[#c5cec0] sm:block"
									aria-hidden
								/>
							)}
							<span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1a7a3a] text-base font-bold text-white">
								{step.n}
							</span>
							<h3 className="mt-4 text-lg font-semibold text-[#0f1419]">{step.title}</h3>
							<p className="mt-2 text-sm leading-relaxed text-[#3d3d3d] sm:text-base">{step.body}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
