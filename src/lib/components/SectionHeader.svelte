<script lang="ts">
	interface Props {
		num: string;
		title: string;
		accent?: string;
		intro: string;
	}

	let { num, title, accent = '', intro }: Props = $props();
</script>

<header class="section-head">
	<span class="section-num">{num}</span>
	<h2 class="section-title">
		{title}{#if accent}<em> {accent}</em>{/if}
	</h2>
	<p class="section-intro">{intro}</p>
</header>
