<script>
  import { page } from '$app/stores'
  import { createEventDispatcher } from 'svelte'
  import { navigationList } from '@/constants/navigation'
  import { base } from '$app/paths'

  let { class: className = '' } = $props()

  const routePath = $derived($page.url.pathname.slice(base.length) || '/')

  const items = navigationList

  const dispatch = createEventDispatcher()

  function navigationItemCLicked() {
    dispatch('update')
  }
</script>

<nav class={`${className} overflow-auto max-md:h-[calc(100dvh-100px)]`}>
  {#each items as item}
    <div>
      <button class="border-0 bg-transparent text-white hover:text-white">
        {item.title}
      </button>

      {#if item.child}
        <div class="my-[15px] ml-3 border-l border-white/[0.123] pl-[15px]">
          {#each item.child as childItem}
            {#if !childItem.subChild}
              <a href={base + childItem.to}>
                <button
                  class={`cursor-pointer flex items-center gap-2 border-0 bg-transparent py-[7px] ${
                    routePath === childItem.to
                      ? 'text-[#0ffa98] hover:text-[#0ffa98]'
                      : 'text-white/75 hover:text-white'
                  }`}
                  on:click={navigationItemCLicked}
                >
                  {childItem.title}

                  {#if childItem.new}
                    <span
                      class="rounded bg-[#0ffa98]/15 px-1.5 py-1 text-[10px] font-semibold uppercase leading-none text-[#0ffa98]"
                    >
                      New
                    </span>
                  {/if}
                </button>
              </a>
            {:else}
              <span class="flex items-center gap-2 py-[7px] text-sm font-light text-white">
                {childItem.title}

                {#if childItem.new}
                  <span
                    class="rounded bg-[#0ffa98]/15 px-1.5 py-1 text-[10px] font-semibold uppercase leading-none text-[#0ffa98]"
                  >
                    New
                  </span>
                {/if}
              </span>

              <div class="pl-[30px]">
                {#each childItem.subChild as subChildItem}
                  <a href={base + subChildItem.to}>
                    <button
                      class={`cursor-pointer flex items-center gap-2 border-0 bg-transparent py-[7px] ${
                        routePath === subChildItem.to
                          ? 'text-[#0ffa98] hover:text-[#0ffa98]'
                          : 'text-white/75 hover:text-white'
                      }`}
                      on:click={navigationItemCLicked}
                    >
                      {subChildItem.title}

                      {#if subChildItem.new}
                        <span
                          class="rounded bg-[#0ffa98]/15 px-1.5 py-1 text-[10px] font-semibold uppercase leading-none text-[#0ffa98]"
                        >
                          New
                        </span>
                      {/if}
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
