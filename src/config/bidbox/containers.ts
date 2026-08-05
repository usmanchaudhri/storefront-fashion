/** BidBox POC — mock clothing containers bound for Pakistan. */

export type ContainerGrade = "A" | "B" | "C";
export type ContainerStatus = "live" | "ending-soon" | "inspecting" | "delivered";

export type BidBoxContainer = {
	id: string;
	title: string;
	origin: string;
	originFlag: string;
	grade: ContainerGrade;
	packing: string;
	piecesEstimate: number;
	destination: "Pakistan";
	images: string[];
	vendor: string;
	reservePricePkr: number;
	currentBidPkr: number;
	bidCount: number;
	/** ISO timestamp */
	endsAt: string;
	status: ContainerStatus;
	category: string;
	description: string;
};

/** Hours from now as ISO string (stable enough for POC demos). */
function endsInHours(hours: number): string {
	return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

export const bidboxContainers: BidBoxContainer[] = [
	{
		id: "bb-kor-a-2401",
		title: "40ft Mixed Shoes — Seoul Premium",
		origin: "South Korea",
		originFlag: "KR",
		grade: "A",
		packing: "Boxed pairs on pallets, 24 cartons per pallet",
		piecesEstimate: 18500,
		destination: "Pakistan",
		images: [
			"/fashion/products/shoes-1.jpg",
			"/fashion/products/shoes-2.jpg",
			"/fashion/products/shoes-3.jpg",
		],
		vendor: "HanRiver Trade Co.",
		reservePricePkr: 4_200_000,
		currentBidPkr: 5_850_000,
		bidCount: 47,
		endsAt: endsInHours(6),
		status: "ending-soon",
		category: "Shoes",
		description:
			"Curated Grade A Korean footwear mix — running, court and lifestyle sneakers in graded size runs. Moisture-controlled packing for Karachi discharge.",
	},
	{
		id: "bb-uae-b-1188",
		title: "20ft Mid-Season Basics — Dubai Hub",
		origin: "UAE",
		originFlag: "AE",
		grade: "B",
		packing: "Compressed carton stacks",
		piecesEstimate: 9200,
		destination: "Pakistan",
		images: ["/fashion/products/dresses-1.jpg", "/fashion/products/t-shirts-2.jpg"],
		vendor: "Gulf Textile FZE",
		reservePricePkr: 2_100_000,
		currentBidPkr: 2_640_000,
		bidCount: 23,
		endsAt: endsInHours(28),
		status: "live",
		category: "Basics",
		description:
			"Sorted Grade B basics from GCC re-export lots. Ideal for wholesale bazaars in Lahore & Faisalabad.",
	},
	{
		id: "bb-tur-a-902",
		title: "40ft Denim & Knit — Istanbul Lot",
		origin: "Turkey",
		originFlag: "TR",
		grade: "A",
		packing: "Hanging garment bags + flat cartons",
		piecesEstimate: 14200,
		destination: "Pakistan",
		images: [
			"/fashion/products/jeans-2.jpg",
			"/fashion/products/jeans-3.jpg",
			"/fashion/products/sweaters-2.jpg",
		],
		vendor: "Anatolia Apparel Export",
		reservePricePkr: 5_500_000,
		currentBidPkr: 6_120_000,
		bidCount: 61,
		endsAt: endsInHours(14),
		status: "live",
		category: "Denim",
		description:
			"Premium Turkish denim and seasonal knits. Full photo set and packing list uploaded by vendor.",
	},
	{
		id: "bb-chn-c-441",
		title: "40ft Mixed Kids & Ladies — Shenzhen",
		origin: "China",
		originFlag: "CN",
		grade: "C",
		packing: "Bulk poly bags in cartons",
		piecesEstimate: 22000,
		destination: "Pakistan",
		images: ["/fashion/products/dresses-2.jpg", "/fashion/products/dresses-3.jpg"],
		vendor: "Pearl River Surplus Ltd.",
		reservePricePkr: 1_450_000,
		currentBidPkr: 1_780_000,
		bidCount: 19,
		endsAt: endsInHours(48),
		status: "live",
		category: "Mixed",
		description:
			"Volume Grade C lot — fast movers for value retail. Escrow protected until Karachi inspection clears.",
	},
	{
		id: "bb-uk-a-77",
		title: "20ft Branded Returns — Manchester",
		origin: "United Kingdom",
		originFlag: "GB",
		grade: "A",
		packing: "Retail hangers in sealed cages",
		piecesEstimate: 4800,
		destination: "Pakistan",
		images: ["/fashion/best-sellers.jpg", "/fashion/products/sweaters-3.jpg"],
		vendor: "Northline Clearance UK",
		reservePricePkr: 3_800_000,
		currentBidPkr: 4_450_000,
		bidCount: 38,
		endsAt: endsInHours(3.5),
		status: "ending-soon",
		category: "Branded",
		description:
			"UK high-street returns, Grade A tagged. High heat auction — multiple wholesale buyers competing.",
	},
	{
		id: "bb-jp-a-303",
		title: "20ft Vintage Mix — Osaka Select",
		origin: "Japan",
		originFlag: "JP",
		grade: "A",
		packing: "Individually sleeved + barcode list",
		piecesEstimate: 3100,
		destination: "Pakistan",
		images: ["/fashion/vintage.jpg", "/fashion/products/jeans-4.jpg"],
		vendor: "Kansai Reloved Inc.",
		reservePricePkr: 6_000_000,
		currentBidPkr: 7_250_000,
		bidCount: 72,
		endsAt: endsInHours(20),
		status: "live",
		category: "Vintage",
		description:
			"Hand-selected Japanese vintage and archival pieces. Photo-verified packing manifest included.",
	},
	{
		id: "bb-kor-b-insp",
		title: "40ft Fleece & Hoodies — Busan (In inspection)",
		origin: "South Korea",
		originFlag: "KR",
		grade: "B",
		packing: "Palletized poly wraps",
		piecesEstimate: 11000,
		destination: "Pakistan",
		images: ["/fashion/products/sweaters-4.jpg", "/fashion/outerwear.jpg"],
		vendor: "Busan Bulk Export",
		reservePricePkr: 3_200_000,
		currentBidPkr: 3_950_000,
		bidCount: 41,
		endsAt: endsInHours(-2),
		status: "inspecting",
		category: "Fleece",
		description:
			"Auction closed. Container at Karachi — BidBox partner inspector verifying grade vs listing.",
	},
	{
		id: "bb-uae-a-done",
		title: "20ft Formal Mix — Sharjah (Delivered)",
		origin: "UAE",
		originFlag: "AE",
		grade: "A",
		packing: "Garment-on-hanger crates",
		piecesEstimate: 5600,
		destination: "Pakistan",
		images: ["/fashion/long-dresses.jpg", "/fashion/products/dresses-4.jpg"],
		vendor: "Emirate Resale Partners",
		reservePricePkr: 2_900_000,
		currentBidPkr: 3_410_000,
		bidCount: 29,
		endsAt: endsInHours(-72),
		status: "delivered",
		category: "Formal",
		description: "Inspection certificate issued. Escrow released to vendor after buyer acceptance.",
	},
];

export const bidboxRecentBids = [
	{ bidder: "Lahore Wholesale Co.", amountPkr: 7_250_000, containerId: "bb-jp-a-303", ago: "12s" },
	{ bidder: "Karachi Traders", amountPkr: 5_850_000, containerId: "bb-kor-a-2401", ago: "28s" },
	{ bidder: "Faisalabad Mart", amountPkr: 6_120_000, containerId: "bb-tur-a-902", ago: "41s" },
	{ bidder: "Multan Imports", amountPkr: 4_450_000, containerId: "bb-uk-a-77", ago: "1m" },
	{ bidder: "Sialkot Apparel Hub", amountPkr: 2_640_000, containerId: "bb-uae-b-1188", ago: "2m" },
	{ bidder: "Islamabad Retail Group", amountPkr: 1_780_000, containerId: "bb-chn-c-441", ago: "3m" },
] as const;

export const bidboxOrigins = [
	"All",
	"South Korea",
	"UAE",
	"Turkey",
	"China",
	"United Kingdom",
	"Japan",
] as const;
export const bidboxGrades = ["All", "A", "B", "C"] as const;

/** Polymarket-style topic chips for the market board. */
export const bidboxTopics = [
	"All",
	"Live",
	"Ending soon",
	"Shoes",
	"Denim",
	"Vintage",
	"Branded",
	"Korea",
	"UAE",
	"Turkey",
	"Grade A",
	"Escrow",
] as const;

export type BidBoxTopic = (typeof bidboxTopics)[number];

export function getBidBoxContainer(id: string): BidBoxContainer | undefined {
	return bidboxContainers.find((c) => c.id === id);
}

export function formatPkr(amount: number): string {
	return new Intl.NumberFormat("en-PK", {
		style: "currency",
		currency: "PKR",
		maximumFractionDigits: 0,
	}).format(amount);
}

/** Compact volume like Polymarket’s “$3M Vol”. */
export function formatVol(amount: number): string {
	if (amount >= 1_000_000) {
		const m = amount / 1_000_000;
		return `₨${m >= 10 ? Math.round(m) : m.toFixed(1).replace(/\.0$/, "")}M`;
	}
	if (amount >= 1_000) {
		return `₨${Math.round(amount / 1_000)}K`;
	}
	return formatPkr(amount);
}

/** How far current bid sits above reserve (0–100+). */
export function aboveReservePct(container: BidBoxContainer): number {
	if (container.reservePricePkr <= 0) return 0;
	return Math.round(
		((container.currentBidPkr - container.reservePricePkr) / container.reservePricePkr) * 100,
	);
}

/** 0–100 heat score from bid activity for the UI bar / “chance” analog. */
export function containerHeat(container: BidBoxContainer): number {
	const bidPressure = Math.min(100, (container.bidCount / 80) * 70);
	const premium =
		container.reservePricePkr > 0
			? Math.min(
					30,
					((container.currentBidPkr - container.reservePricePkr) / container.reservePricePkr) * 100,
				)
			: 0;
	return Math.round(Math.min(100, bidPressure + premium));
}

export function matchesBidBoxTopic(container: BidBoxContainer, topic: BidBoxTopic): boolean {
	if (topic === "All") return true;
	if (topic === "Live") return container.status === "live";
	if (topic === "Ending soon") return container.status === "ending-soon";
	if (topic === "Escrow") return container.status === "inspecting" || container.status === "delivered";
	if (topic === "Korea") return container.origin === "South Korea";
	if (topic === "UAE") return container.origin === "UAE";
	if (topic === "Turkey") return container.origin === "Turkey";
	if (topic === "Grade A") return container.grade === "A";
	return container.category.toLowerCase() === topic.toLowerCase();
}
