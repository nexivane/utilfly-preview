<script>
  import '@/assets/style.css'

  let { children } = $props()
</script>

<div class="min-h-screen bg-[linear-gradient(#080e20,#03050c)] font-[Poppins,sans-serif]">{@render children()}</div>
