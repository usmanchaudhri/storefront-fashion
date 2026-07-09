import { isFashionTheme } from "@/lib/theme";
import { CategoryHero } from "@/ui/components/plp/category-hero";
import { FashionCategoryHero } from "@/ui/components/themes/fashion/plp/fashion-category-hero";

interface BreadcrumbItem {
	label: string;
	href: string;
}

interface CategoryHeroRouterProps {
	title: string;
	description?: string | null;
	backgroundImage?: string | null;
	breadcrumbs: BreadcrumbItem[];
	itemCount?: number;
}

export function CategoryHeroRouter(props: CategoryHeroRouterProps) {
	if (isFashionTheme()) {
		return (
			<FashionCategoryHero
				title={props.title}
				description={props.description}
				breadcrumbs={props.breadcrumbs}
				itemCount={props.itemCount}
			/>
		);
	}

	return (
		<CategoryHero
			title={props.title}
			description={props.description}
			backgroundImage={props.backgroundImage}
			breadcrumbs={props.breadcrumbs}
		/>
	);
}
