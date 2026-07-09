/** Klothing Fashion — pre-loved garment journey from auction to doorstep. */

export type FashionProcessStep = {
	step: number;
	title: string;
	description: string;
	image: string;
	imageAlt: string;
};

export const fashionProcessSteps: FashionProcessStep[] = [
	{
		step: 1,
		title: "Auction sourcing",
		description: "We bid on curated lots of pre-loved clothing at trusted estate and wholesale auctions.",
		image: "/fashion/process/auction-sourcing.jpg",
		imageAlt: "Auctioneer with gavel at a clothing lot sale",
	},
	{
		step: 2,
		title: "Warehouse intake",
		description: "Every batch arrives at our sorting warehouses, logged, graded, and queued for care.",
		image: "/fashion/process/warehouse-intake.jpg",
		imageAlt: "Workers receiving and sorting clothing in a warehouse",
	},
	{
		step: 3,
		title: "Wash & sanitize",
		description: "Each piece is professionally cleaned and sanitized before it ever touches a rack.",
		image: "/fashion/process/wash-sanitize.jpg",
		imageAlt: "Industrial washing machines cleaning garments",
	},
	{
		step: 4,
		title: "Repackage",
		description: "Items are steamed, inspected again, and packed in fresh, recyclable garment bags.",
		image: "/fashion/process/repackage.jpg",
		imageAlt: "Clothing folded and packed into garment bags",
	},
	{
		step: 5,
		title: "Ship worldwide",
		description:
			"Ready for your wardrobe — dispatched across the globe with tracked, carbon-conscious delivery.",
		image: "/fashion/process/ship-worldwide.jpg",
		imageAlt: "Packed orders prepared for global shipping",
	},
];
