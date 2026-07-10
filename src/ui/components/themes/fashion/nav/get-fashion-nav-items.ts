import { executePublicGraphQL } from "@/lib/graphql";
import { FashionNavCategoriesDocument } from "@/gql/graphql";
import { CACHE_PROFILES, applyCacheProfile } from "@/lib/cache-manifest";
import {
	fashionNavRootCategorySlugs,
	type FashionNavCategoryColumn,
	type FashionNavItem,
	type FashionNavRootCategorySlug,
} from "@/config/themes/fashion/nav";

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

function categoryToColumn(category: CategoryNode): FashionNavCategoryColumn | null {
	if (!category) {
		return null;
	}

	return {
		name: category.name,
		slug: category.slug,
		href: `/categories/${category.slug}`,
		children: (category.children?.edges ?? []).map(({ node }) => ({
			name: node.name,
			href: `/categories/${node.slug}`,
		})),
	};
}

function columnToNavItems(column: FashionNavCategoryColumn, sectionStart = false): FashionNavItemResolved[] {
	const items: FashionNavItemResolved[] = [
		{
			name: column.name,
			href: column.href,
			isSectionLabel: true,
			sectionStart,
		},
	];

	for (const child of column.children) {
		items.push({
			name: child.name,
			href: child.href,
			indent: true,
		});
	}

	return items;
}

function flattenNavColumns(columns: FashionNavCategoryColumn[]): FashionNavItemResolved[] {
	return columns.flatMap((column, index) => columnToNavItems(column, index > 0));
}

/** Root categories + sub-categories from Saleor — used by the Categories mega menu. */
export async function getFashionNavCategoryColumns(channel: string): Promise<FashionNavCategoryColumn[]> {
	"use cache";
	applyCacheProfile(CACHE_PROFILES.navigation, `fashion-nav-categories:${channel}`);

	const [womenSlug, menSlug, apparelSlug, accessoriesSlug] = fashionNavRootCategorySlugs;

	const result = await executePublicGraphQL(FashionNavCategoriesDocument, {
		variables: {
			womenSlug,
			menSlug,
			apparelSlug,
			accessoriesSlug,
			first: 50,
		},
		revalidate: 60 * 60,
	});

	if (!result.ok) {
		return [];
	}

	const data = result.data;

	return fashionNavRootCategorySlugs
		.map((slug) => categoryToColumn(data[slug as FashionNavRootCategorySlug] ?? null))
		.filter((column): column is FashionNavCategoryColumn => column !== null);
}

/** Flat list for mobile / legacy vertical nav. */
export async function getFashionNavItems(channel: string): Promise<FashionNavItemResolved[]> {
	const columns = await getFashionNavCategoryColumns(channel);
	return flattenNavColumns(columns);
}
