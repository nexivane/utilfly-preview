<script>
  import Highlight from 'svelte-highlight'
  import typescript from 'svelte-highlight/languages/typescript'
  import materialDarker from 'svelte-highlight/styles/material-darker'
  import { formatCode } from '@/utils/formatCode'

  let props = $props()
  const code = $derived(formatCode(props?.value, props?.json) || '')
</script>

<svelte:head>
  {@html materialDarker}
</svelte:head>

<div>
  <Highlight language={typescript} {code} />
</div>
