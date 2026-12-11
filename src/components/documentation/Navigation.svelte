<script>
  import { page } from '$app/stores'
  import { createEventDispatcher } from 'svelte'
  import { navigationList } from '@/constants/navigation'
  import { base } from '$app/paths'

  $: routePath = $page.url.pathname.slice(base.length) || '/'

  const items = navigationList

  const dispatch = createEventDispatcher()

  function navigationItemCLicked() {
    dispatch('update')
  }
</script>

<nav class="overflow-auto max-[800px]:h-[94vh]">
  {#each items as item}
    <div>
      <button class="border-0 bg-transparent text-white hover:text-white">{item.title}</button>
      {#if item.child}
        <div class="my-[15px] ml-3 border-l border-white/[0.123] pl-[15px]">
          {#each item.child as childItem}
            {#if !childItem.subChild}
              <a href={base + childItem.to}>
                <button
                  class={`block cursor-pointer border-0 bg-transparent py-[7px] ${routePath === childItem.to ? 'text-[#0ffa98] hover:text-[#0ffa98]' : 'text-white/75 hover:text-white'}`}
                  on:click={navigationItemCLicked}
                >
                  {childItem.title}
                </button>
              </a>
            {:else}
              <span class="block py-[7px] text-sm font-light text-white">{childItem.title}</span>
              <div class="pl-[30px]">
                {#each childItem.subChild as subChildItem}
                  <a href={base + subChildItem.to}>
                    <button
                      class={`block cursor-pointer border-0 bg-transparent py-[7px] ${routePath === subChildItem.to ? 'text-[#0ffa98] hover:text-[#0ffa98]' : 'text-white/75 hover:text-white'}`}
                      on:click={navigationItemCLicked}
                    >
                      {subChildItem.title}
                    </button>
                  </a>
                {/each}
              </div>
            {/if}
          {/each}
        </div>
      {/if}
    </div>
  {/each}
</nav>
