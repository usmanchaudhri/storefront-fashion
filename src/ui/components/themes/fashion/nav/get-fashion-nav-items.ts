import { executePublicGraphQL } from "@/lib/graphql";
import { FashionNavCategoriesDocument } from "@/gql/graphql";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import { fashionNavRootCategorySlugs, type FashionNavItem } from "@/config/themes/fashion/nav";

export type FashionNavItemResolved = FashionNavItem;

type CategoryNode = {
	name: string;
	slug: string;
	children?: {
		edges: Array<{
			node: {
				name: string;
				slug: string;
			};
		}>;
	} | null;
} | null;

function categoryToNavItems(category: CategoryNode, sectionStart = false): FashionNavItemResolved[] {
	if (!category) {
		return [];
	}

	const items: FashionNavItemResolved[] = [
		{
			name: category.name,
			href: `/categories/${category.slug}`,
			isSectionLabel: true,
			sectionStart,
		},
	];

	for (const { node } of category.children?.edges ?? []) {
		items.push({
			name: node.name,
			href: `/categories/${node.slug}`,
			indent: true,
		});
	}

	return items;
}

/** Women & Apparel plus sub-categories from Saleor — sole source for the Categories menu. */
export async function getFashionNavItems(channel: string): Promise<FashionNavItemResolved[]> {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.navigation, `fashion-nav-categories:${channel}`);

	const [womenSlug, apparelSlug] = fashionNavRootCategorySlugs;

	const result = await executePublicGraphQL(FashionNavCategoriesDocument, {
		variables: {
			womenSlug,
			apparelSlug,
			first: 50,
		},
		revalidate: 60 * 60,
	});

	if (!result.ok) {
		return [];
	}

	const womenItems = categoryToNavItems(result.data.women ?? null);
	const apparelItems = categoryToNavItems(result.data.apparel ?? null, womenItems.length > 0);

	return [...womenItems, ...apparelItems];
}
