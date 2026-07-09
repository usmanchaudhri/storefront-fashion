"use client";

import Link from "next/link";
import { Ruler } from "lucide-react";
import {
	Accordion,
	AccordionItemWithContext,
	AccordionTrigger,
	AccordionContent,
} from "@/ui/components/ui/accordion";
import { Badge } from "@/ui/components/ui/badge";
import type { PolicyLabelValues } from "@/lib/content/policy-format";
import { fashionSizeGuideHref } from "./fashion-pdp-layout";
import { type ReactNode } from "react";

interface Attribute {
	name: string;
	value: string | boolean | string[];
}

interface FashionProductAttributesProps {
	descriptionHtml?: string[] | null;
	attributes?: Attribute[];
	careInstructions?: string | null;
	policyLabels: PolicyLabelValues;
	channel: string;
	className?: string;
}

const SHIPPING_BODY =
	"Free shipping on orders over {freeShippingThreshold}. Standard delivery 3-5 business days.";
const RETURNS_BODY =
	"Free returns within {returnsWindowDays} days of purchase. Items must be unused and in original packaging.";

function interpolatePolicyCopy(template: string, policyLabels: PolicyLabelValues): string {
	return template
		.replace("{freeShippingThreshold}", policyLabels.freeShippingThreshold)
		.replace("{returnsWindowDays}", String(policyLabels.returnsWindowDays));
}

const triggerClass = "py-4 font-nav text-xs font-medium uppercase tracking-[0.12em] hover:no-underline";

export function FashionProductAttributes({
	descriptionHtml,
	attributes = [],
	careInstructions,
	policyLabels,
	channel,
	className,
}: FashionProductAttributesProps) {
	const formatValue = (value: string | boolean | string[]): ReactNode => {
		if (typeof value === "boolean") return value ? "Yes" : "No";
		if (Array.isArray(value)) {
			return (
				<div className="flex flex-wrap justify-end gap-1">
					{value.map((v) => (
						<Badge key={v} variant="secondary" className="rounded-sm font-normal">
							{v}
						</Badge>
					))}
				</div>
			);
		}
		return value;
	};

	const displayAttributes = attributes.filter((attr) => !["Size", "Color", "Bundle"].includes(attr.name));

	const hasContent =
		(descriptionHtml && descriptionHtml.length > 0) ||
		displayAttributes.length > 0 ||
		careInstructions ||
		policyLabels.freeShippingThreshold ||
		policyLabels.returnsWindowDays;

	if (!hasContent) {
		return null;
	}

	const sizeGuidePath = `/${channel}${fashionSizeGuideHref}`;

	return (
		<Accordion type="multiple" defaultValue={["description"]} className={className}>
			{descriptionHtml && descriptionHtml.length > 0 ? (
				<AccordionItemWithContext value="description" className="border-border">
					<AccordionTrigger className={triggerClass}>Description</AccordionTrigger>
					<AccordionContent>
						<div className="prose prose-sm max-w-none text-muted-foreground prose-headings:font-display prose-headings:italic prose-headings:text-foreground prose-p:text-muted-foreground">
							{descriptionHtml.map((html) => (
								<div key={html} dangerouslySetInnerHTML={{ __html: html }} />
							))}
						</div>
					</AccordionContent>
				</AccordionItemWithContext>
			) : null}

			{displayAttributes.length > 0 ? (
				<AccordionItemWithContext value="details" className="border-border">
					<AccordionTrigger className={triggerClass}>Details</AccordionTrigger>
					<AccordionContent>
						<dl className="grid gap-3 text-sm">
							{displayAttributes.map((attr) => (
								<div
									key={attr.name}
									className="border-border/60 flex items-start justify-between gap-4 border-b pb-3 last:border-0"
								>
									<dt className="text-muted-foreground">{attr.name}</dt>
									<dd className="text-right font-medium text-foreground">{formatValue(attr.value)}</dd>
								</div>
							))}
						</dl>
					</AccordionContent>
				</AccordionItemWithContext>
			) : null}

			{careInstructions ? (
				<AccordionItemWithContext value="care" className="border-border">
					<AccordionTrigger className={triggerClass}>Care</AccordionTrigger>
					<AccordionContent className="text-sm leading-relaxed text-muted-foreground">
						{careInstructions}
					</AccordionContent>
				</AccordionItemWithContext>
			) : null}

			<AccordionItemWithContext value="size-guide" className="border-border">
				<AccordionTrigger className={triggerClass}>Size guide</AccordionTrigger>
				<AccordionContent className="text-sm text-muted-foreground">
					<p className="leading-relaxed">
						Not sure about fit? Check our size guide for measurements and tips on buying pre-loved pieces.
					</p>
					<Link
						href={sizeGuidePath}
						className="mt-3 inline-flex items-center gap-1.5 font-nav text-xs uppercase tracking-wide text-brand-orange-dark transition-colors hover:text-brand-orange"
					>
						<Ruler className="h-3.5 w-3.5" aria-hidden />
						View size guide
					</Link>
				</AccordionContent>
			</AccordionItemWithContext>

			<AccordionItemWithContext value="shipping" className="border-border">
				<AccordionTrigger className={triggerClass}>Shipping & returns</AccordionTrigger>
				<AccordionContent className="text-sm leading-relaxed text-muted-foreground">
					{policyLabels.freeShippingThreshold ? (
						<p className="mb-2">{interpolatePolicyCopy(SHIPPING_BODY, policyLabels)}</p>
					) : null}
					<p>{interpolatePolicyCopy(RETURNS_BODY, policyLabels)}</p>
				</AccordionContent>
			</AccordionItemWithContext>
		</Accordion>
	);
}
