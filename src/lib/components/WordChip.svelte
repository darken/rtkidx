<script lang="ts">
	import { wordPopup } from '$lib/wordPopup.svelte';

	let { id, word, reading }: { id: string; word: string; reading: string } = $props();

	const tipId = $props.id();
	let tip: HTMLSpanElement | undefined = $state();
	let shift = $state(0);
	let below = $state(false);

	let open = $derived(wordPopup.open === id);

	const EDGE = 8;

	// Keep the popup inside the viewport: nudge it sideways at the screen edges, and drop it below the word near the top
	function place() {
		if (!tip) {
			return;
		}

		shift = 0;
		below = false;
		const rect = tip.getBoundingClientRect();

		if (rect.left < EDGE) {
			shift = EDGE - rect.left;
		} else if (rect.right > window.innerWidth - EDGE) {
			shift = window.innerWidth - EDGE - rect.right;
		}

		below = rect.top < EDGE;
	}

	function toggle() {
		wordPopup.open = open ? null : id;
	}

	$effect(() => {
		if (open) {
			place();
		}
	});
</script>

<span class="chip" data-word-chip>
	<button
		type="button"
		class="word"
		class:open
		aria-expanded={open}
		aria-describedby={open ? tipId : undefined}
		onclick={toggle}
		onmouseenter={place}>{word}</button
	>
	<span bind:this={tip} id={tipId} class="tip" class:below role="tooltip" style:--shift="{shift}px"
		>{reading}</span
	>
</span>

<style>
	.chip {
		/* Read the page's colors here: Pico redefines --pico-color on <button> as the button text color */
		--chip-color: var(--pico-color);
		--chip-background: var(--pico-card-sectioning-background-color);
		position: relative;
		display: inline-block;
		margin: 0 0.35rem 0.2rem 0;
	}

	.word {
		all: unset;
		display: inline-block;
		font-size: 16px;
		color: var(--chip-color);
		background: var(--chip-background);
		padding: 0.05rem 0.25rem;
		border-radius: 8px;
		cursor: pointer;
	}
	.word:focus-visible {
		outline: 2px solid var(--pico-primary);
		outline-offset: 1px;
	}
	.word.open {
		color: var(--pico-primary-inverse);
		background: var(--pico-primary);
	}

	.tip {
		--offset: 4px;
		position: absolute;
		left: 50%;
		bottom: calc(100% + 8px);
		z-index: 2;
		padding: 3px 8px;
		border-radius: 6px;
		font-size: 14px;
		white-space: nowrap;
		color: var(--pico-background-color);
		background: var(--pico-color);
		pointer-events: none;
		opacity: 0;
		visibility: hidden;
		transform: translateX(calc(-50% + var(--shift))) translateY(var(--offset));
		transition:
			opacity 0.12s ease,
			transform 0.12s ease,
			visibility 0.12s;
	}
	.tip.below {
		--offset: -4px;
		bottom: auto;
		top: calc(100% + 8px);
	}

	/* Arrow pointing at the word, kept centered on it when the popup is nudged */
	.tip::after {
		content: '';
		position: absolute;
		top: 100%;
		left: calc(50% - var(--shift));
		margin-left: -5px;
		border: 5px solid transparent;
		border-top-color: var(--pico-color);
	}
	.tip.below::after {
		top: auto;
		bottom: 100%;
		border-top-color: transparent;
		border-bottom-color: var(--pico-color);
	}

	.word.open + .tip {
		--offset: 0px;
		opacity: 1;
		visibility: visible;
	}
	@media (hover: hover) {
		.word:hover + .tip {
			--offset: 0px;
			opacity: 1;
			visibility: visible;
		}
	}
</style>
