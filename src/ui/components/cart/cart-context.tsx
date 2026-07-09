"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type AddedCartItem = {
	name: string;
	image?: string | null;
	price?: string;
	variantLabel?: string;
};

interface CartContextType {
	isOpen: boolean;
	openCart: () => void;
	closeCart: () => void;
	toggleCart: () => void;
	addedItem: AddedCartItem | null;
	isAddedPopoverOpen: boolean;
	notifyItemAdded: (item: AddedCartItem) => void;
	dismissAddedPopover: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(false);
	const [addedItem, setAddedItem] = useState<AddedCartItem | null>(null);
	const [isAddedPopoverOpen, setIsAddedPopoverOpen] = useState(false);

	const openCart = useCallback(() => setIsOpen(true), []);
	const closeCart = useCallback(() => setIsOpen(false), []);
	const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

	const notifyItemAdded = useCallback((item: AddedCartItem) => {
		setAddedItem(item);
		setIsAddedPopoverOpen(true);
	}, []);

	const dismissAddedPopover = useCallback(() => {
		setIsAddedPopoverOpen(false);
	}, []);

	return (
		<CartContext.Provider
			value={{
				isOpen,
				openCart,
				closeCart,
				toggleCart,
				addedItem,
				isAddedPopoverOpen,
				notifyItemAdded,
				dismissAddedPopover,
			}}
		>
			{children}
		</CartContext.Provider>
	);
}

export function useCart() {
	const context = useContext(CartContext);
	if (!context) {
		throw new Error("useCart must be used within a CartProvider");
	}
	return context;
}
