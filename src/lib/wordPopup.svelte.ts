// Which example word's reading popup is open; only one is open at a time across the page
export const wordPopup = $state<{ open: string | null }>({ open: null });

export function closeWordPopup() {
	wordPopup.open = null;
}
