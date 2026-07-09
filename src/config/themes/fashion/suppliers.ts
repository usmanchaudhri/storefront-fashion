/** Supplier partners — where Klothing Fashion sources pre-loved inventory. */

export type FashionSupplier = {
	name: string;
	location: string;
	description: string;
	image: string;
	imageAlt: string;
};

export const fashionSuppliers: FashionSupplier[] = [
	{
		name: "Pacific Reclaim Co.",
		location: "Los Angeles, CA",
		description: "Bulk sorted women's and men's apparel from West Coast estate sales and closet cleanouts.",
		image: "/fashion/suppliers/pacific-reclaim.jpg",
		imageAlt: "Racks of sorted used clothing in a warehouse aisle",
	},
	{
		name: "Green Thread Wholesale",
		location: "Portland, OR",
		description: "Sustainably graded seasonal pieces — knits, denim, and everyday layers in small batches.",
		image: "/fashion/suppliers/green-thread.jpg",
		imageAlt: "Folded clothing stacked on warehouse shelves",
	},
	{
		name: "Circle Rack Depot",
		location: "Chicago, IL",
		description: "Midwest thrift consolidator specializing in premium brands and vintage statement pieces.",
		image: "/fashion/suppliers/circle-rack.jpg",
		imageAlt: "Clothing inventory stored on industrial warehouse racks",
	},
	{
		name: "Bay Area Pre-Loved",
		location: "Oakland, CA",
		description: "Curated secondhand drops from community swap events and local resale partners.",
		image: "/fashion/suppliers/bay-area-preloved.jpg",
		imageAlt: "Used garments hanging in a bright sorting warehouse",
	},
];
