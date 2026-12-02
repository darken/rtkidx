<script lang="ts">
	import { fade } from 'svelte/transition';
	import type { KanjiEntry } from '../types';

	let {
		character,
		entry,
		visibleField,
		showAll,
		checked,
		onToggle
	}: {
		character: string;
		entry: KanjiEntry;
		visibleField: number;
		showAll: boolean;
		checked: boolean;
		onToggle: () => void;
	} = $props();

	let study = $derived(visibleField !== -1);
	let revealed = $derived(showAll || checked);
	// While studying, the visible side is plain text until revealed, so tapping it reveals instead of navigating
	let linked = $derived(!study || revealed);

	function handleCardClick(event: MouseEvent) {
		// Links and the checkbox handle their own clicks
		if (!study || (event.target as HTMLElement).closest('a, input')) {
			return;
		}

		onToggle();
	}
</script>

<!-- The checkbox is the keyboard-accessible control; clicking the card is a pointer shortcut for it -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<article class="result" class:study class:revealed={study && checked} onclick={handleCardClick}>
	{#if study}
		<input
			class="toggle"
			type="checkbox"
			{checked}
			onchange={onToggle}
			aria-label="Select {entry.kanji}"
		/>
	{/if}
	<div class="row">
		{#if visibleField !== 1 || revealed}
			{#if linked}
				<a
					class="title"
					lang="ja"
					target="_blank"
					href="https://jisho.org/search/{character}%20%23kanji"
					in:fade={{ duration: 150 }}>{entry.kanji}</a
				>
			{:else}
				<span class="title" lang="ja">{entry.kanji}</span>
			{/if}
		{/if}
		<div class="column">
			<span class="num">{entry.id.toString().padStart(4, '0')}</span>
			{#if visibleField !== 0 || revealed}
				{#if linked}
					<a
						class="keyword"
						target="_blank"
						href="https://wordnik.com/words/{entry.keyword}"
						in:fade={{ duration: 150 }}>{entry.keyword}</a
					>
				{:else}
					<span class="keyword">{entry.keyword}</span>
				{/if}
			{/if}
		</div>
	</div>
	{#if visibleField !== 0 || revealed}
		<div class="components" in:fade={{ duration: 150 }}>{entry.components}</div>
		<div class="words" lang="ja" in:fade={{ duration: 150 }}>
			{#each entry.words as [word, reading]}
				<span class="word" title={reading}>{word}</span>
			{/each}
		</div>
	{/if}
</article>

<style>
	.result {
		position: relative;
		margin: 0;
		padding: 12px;
		border-radius: 8px;
		word-wrap: break-word;
		min-width: 0;
		transition: box-shadow 0.15s ease;
	}

	.result.study {
		cursor: pointer;
		user-select: none;
	}
	.result.revealed {
		box-shadow: 0 0 0 2px var(--pico-primary);
	}

	.result .toggle {
		position: absolute;
		top: 10px;
		right: 10px;
		margin: 0;
	}

	.result .row {
		display: flex;
		gap: 6px;
	}
	.result .column {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	[lang='ja'] {
		font-family: 'Noto Sans JP', var(--pico-font-family-sans-serif);
	}

	.result .title {
		font-size: 26px;
		font-weight: bold;
		color: inherit;
		text-decoration: none;
	}
	.result .num {
		font-size: 18px;
		font-weight: bold;
		color: indianred;
	}
	.result .keyword {
		font-size: 18px;
		font-weight: bold;
		text-decoration: none;
	}
	span.keyword {
		color: var(--pico-primary);
	}
	.result .components {
		font-size: 14px;
		color: var(--pico-muted-color);
		margin-top: 2px;
	}
	.result .words {
		margin-top: 2px;
	}
	.result .words .word {
		display: inline-block;
		font-size: 16px;
		color: var(--pico-color);
		background: var(--pico-card-sectioning-background-color);
		padding: 0.05rem 0.25rem;
		margin: 0 0.35rem 0.2rem 0;
		border-radius: 8px;
	}
</style>
