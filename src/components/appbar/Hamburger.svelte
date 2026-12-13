<script>
  import Navigation from '@/components/documentation/Navigation.svelte'
  import Tag from '@/components/ui/Tag.svelte'
  import { base } from '$app/paths'

  const version = __APP_VERSION__

  let dialog = false

  function openDialog() {
    dialog = true
  }

  function closeDialog() {
    setTimeout(() => {
      dialog = false
    }, 100)
  }
</script>

<button
  class="ml-2.5 flex cursor-pointer justify-center border-0 bg-transparent text-white"
  on:click={openDialog}
>
  <img src={base + '/menu.svg'} alt="hamburger" />
</button>
<dialog class="fixed left-0 top-0 m-0 w-full border-0 bg-[#0b132c]" open={dialog}>
  <div class="flex justify-between mt-8 mb-5 mx-5">
    <Tag small type="primary">{version}</Tag>
    <div class="flex items-center justify-center gap-3">
      <a href="https://www.npmjs.com/package/utilfly">
        <button class="cursor-pointer">
          <img width="30" height="30" src={base + '/npm.svg'} alt="npm" />
        </button>
      </a>
      <a href="https://github.com/nexivane/utilfly">
        <button class="cursor-pointer">
          <img width="30" height="30" src={base + '/github.svg'} alt="github" />
        </button>
      </a>
    </div>
    <button on:click={closeDialog} class="cursor-pointer">
      <img src={base + '/close.svg'} alt="close" />
    </button>
  </div>
  <Navigation class="px-5" on:update={closeDialog} />
</dialog>
