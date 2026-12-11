<script>
  let props = $props()
  const smallClass = props.small ? 'text-xs' : ''
  const typeClass = props.type === 'primary' ? 'border-[#0ffa9881] bg-[#0ffa981e] text-white' : ''
</script>

<code class={`rounded-lg border border-white/15 bg-white/[0.116] px-2 py-1 ${smallClass} ${typeClass}`}>{@render props.children()}</code>
