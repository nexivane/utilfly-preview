<script>
  import Navigation from '@/components/documentation/Navigation.svelte'
  import Appbar from '@/components/ui/Appbar.svelte'

  let { children } = $props()
</script>

<div class="min-h-screen w-full border-0 bg-[linear-gradient(#0b132c,#050814)] text-left text-white">
  <Appbar />
  <div class="flex justify-center px-[30px] pb-[30px] pt-10 max-[800px]:px-5">
    <div class="flex w-[900px] max-[800px]:block max-[800px]:w-full">
      <div class="sticky top-[120px] h-[80vh] w-[30%] overflow-y-auto max-[800px]:hidden"><Navigation /></div>
      <div class="w-[70%] pl-10 font-light max-[800px]:w-full max-[800px]:p-0">
        {@render children()}
      </div>
    </div>
  </div>
</div>

