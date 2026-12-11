<script>
  let props = $props()
</script>

<p class={props.class || 'my-3'}><slot /></p>
