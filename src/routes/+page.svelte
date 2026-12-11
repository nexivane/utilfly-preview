<script>
  import Text from '@/components/ui/Text.svelte'
  import { register } from 'utilfly'
  import { first, last, findById } from 'utilfly/array'
  import { isNotEmpty as isNotEmptyObject } from 'utilfly/object'
  import { isNumber } from 'utilfly/types'
  import { base } from '$app/paths'
  import Code from '../components/ui/Code.svelte'

  register({ identifierName: 'id' })

  const items = [
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Orange' }
  ]

  let selectElement = $state(null)
  let inputElement = $state(null)

  let contentValue = $state(items)
  let inputValue = $state('')
  let isInputFocused = $state(false)
  let selected = $state('')

  const hints = [
    { text: 'items', action: () => items },
    { text: 'first(items)', action: () => first(items) },
    { text: 'last(items)', action: () => last(items) },
    { text: 'findById(items, 2)', action: () => findById(items, 2) },
    { text: 'isNumber(2)', action: () => isNumber(2) },
    {
      text: 'isNotEmpty({}) (Object)',
      action: () => isNotEmptyObject({})
    }
  ]

  let filteredHints = $derived(
    hints.filter(
      (hint) =>
        hint.text.toLowerCase().includes(inputValue.toLowerCase()) && hint.text !== inputValue
    )
  )

  function handleFocus() {
    isInputFocused = true
  }

  function handleBlur(event) {
    if (selectElement?.contains(event.relatedTarget)) return

    isInputFocused = false
  }

  function handleOutsideClick(event) {
    if (!selectElement?.contains(event.target)) {
      isInputFocused = false
    }
  }

  function toggleSuggestions() {
    isInputFocused = !isInputFocused

    if (isInputFocused) {
      inputElement?.focus()
    }
  }

  function executeHint(item) {
    if (!item) return

    try {
      contentValue = item.action()
      selected = item.text
      inputValue = item.text
      isInputFocused = false
    } catch (error) {
      console.error('Method execution error:', error)
    }
  }

  function changeInput() {
    const item = hints.find((hint) => hint.text === inputValue)

    if (item) {
      executeHint(item)
    }
  }

  function handleSuggestClick(item) {
    executeHint(item)
  }

  function handleKeydown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      changeInput()
    }

    if (event.key === 'Escape') {
      isInputFocused = false
      inputElement?.blur()
    }
  }
</script>

<svelte:window onpointerdown={handleOutsideClick} />

<main class="min-h-screen bg-[linear-gradient(#0b132c,#050814)] text-white flex justify-center">
  <section class="w-full max-w-[500px] px-5 pt-18 pb-18">
    <!-- Header -->
    <h1 class="text-[52px] font-light tracking-tight text-emerald-400">
      <a
        href="https://www.npmjs.com/package/utilfly"
        target="_blank"
        rel="noreferrer"
        class="hover:underline"
      >
        utilfly
      </a>
    </h1>

    <p class="mt-4 text-center text-lg text-white">
      try and install using
      <span class="text-emerald-400">npm i utilfly</span>
    </p>

    <!-- Documentation -->
    <div class="mt-8">
      <a
        href={base + '/documentation/getting-started/installation'}
        class="inline-flex items-center justify-center rounded-lg border border-emerald-500 px-7 py-4 text-sm text-white transition hover:bg-emerald-500/10"
      >
        Documentation
      </a>
    </div>

    <!-- Select -->
    <div bind:this={selectElement} class="relative mt-8 mb-4">
      <!-- Input -->
      <div
        class={`cursor-text flex w-full items-center justify-between rounded-xl border px-5 py-4 transition-all duration-200 ${
          isInputFocused
            ? 'border-emerald-400 bg-[#0d1426]'
            : 'border-white/20 bg-[#0b1224] hover:border-white/20'
        }`}
        role="button"
        tabindex="0"
        onkeydown={handleKeydown}
        onclick={() => (isInputFocused = true)}
      >
        <div class="flex w-full items-center gap-3">
          <Text class="text-xl">🔥</Text>

          <input
            bind:this={inputElement}
            bind:value={inputValue}
            onfocus={handleFocus}
            onblur={handleBlur}
            onkeydown={handleKeydown}
            onclick={() => (isInputFocused = true)}
            placeholder="Select methods here ..."
            autocomplete="off"
            spellcheck="false"
            class="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-400"
          />
        </div>

        <button
          type="button"
          onpointerdown={(event) => event.preventDefault()}
          onclick={toggleSuggestions}
          class="ml-3 shrink-0 text-gray-400 transition hover:text-emerald-400"
          aria-label="Toggle suggestions"
          aria-expanded={isInputFocused}
        >
          <svg
            class={`h-5 w-5 transition-transform duration-200 ${
              isInputFocused ? 'rotate-180' : ''
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      <!-- Dropdown -->
      {#if isInputFocused}
        <div
          class="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-xl border border-white/10 bg-[#111a2e] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
        >
          <div class="font-mono text-sm">
            {#each filteredHints as item (item.text)}
              <button
                type="button"
                onpointerdown={(event) => event.preventDefault()}
                onclick={() => handleSuggestClick(item)}
                class="relative flex w-full items-center justify-between rounded-lg px-4 py-3 text-left transition hover:bg-emerald-400/10"
              >
                <span
                  class={`transition-colors ${
                    selected === item.text ? 'text-emerald-300' : 'text-gray-300'
                  }`}
                >
                  {item.text}
                </span>

                {#if selected === item.text}
                  <span class="ml-3 text-emerald-400">✓</span>
                {/if}
              </button>
            {/each}

            {#if filteredHints.length === 0}
              <div class="px-4 py-5 text-center text-sm text-gray-500">No methods found</div>
            {/if}
          </div>
        </div>
      {/if}
    </div>

    <Code value={contentValue} json />
  </section>
</main>
