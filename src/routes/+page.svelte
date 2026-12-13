<script>
  import Text from '@/components/ui/Text.svelte'
  import { register, array, object, string, types } from 'utilfly'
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
  let activeIndex = $state(-1)

  const hints = [
    { text: 'items', action: () => items },
    { text: 'array.isNotEmpty(items)', action: () => array.isNotEmpty(items) },
    { text: 'array.first(items)', action: () => array.first(items) },
    { text: 'array.second(items)', action: () => array.second(items) },
    { text: 'array.last(items)', action: () => array.last(items) },
    { text: 'array.findById(items, 2)', action: () => array.findById(items, 2) },
    { text: 'array.findIndexById(items, 2)', action: () => array.findIndexById(items, 2) },
    { text: 'array.filterById(items, 2)', action: () => array.filterById(items, 2) },
    { text: 'array.clone(items)', action: () => array.clone(items) },
    { text: 'array.compare(items, [...items])', action: () => array.compare(items, [...items]) },
    { text: 'array.unique([1, 1, 2, 3])', action: () => array.unique([1, 1, 2, 3]) },
    { text: 'object.isNotEmpty({})', action: () => object.isNotEmpty({}) },
    { text: "object.clone({ name: 'Ada' })", action: () => object.clone({ name: 'Ada' }) },
    {
      text: "object.compare({ name: 'Ada' }, { name: 'Ada' })",
      action: () => object.compare({ name: 'Ada' }, { name: 'Ada' })
    },
    { text: "string.isNotEmpty('utilfly')", action: () => string.isNotEmpty('utilfly') },
    { text: 'types.isBoolean(true)', action: () => types.isBoolean(true) },
    { text: "types.isString('utilfly')", action: () => types.isString('utilfly') },
    { text: 'types.isObject({})', action: () => types.isObject({}) },
    { text: 'types.isArray([])', action: () => types.isArray([]) },
    { text: 'types.isFunction(() => {})', action: () => types.isFunction(() => {}) },
    { text: 'types.isNumber(2)', action: () => types.isNumber(2) }
  ]

  let filteredHints = $derived(
    hints.filter((hint) => hint.text.toLowerCase().includes(inputValue.toLowerCase()))
  )

  function handleFocus() {
    isInputFocused = true
  }

  function handleInput() {
    isInputFocused = true
    activeIndex = -1
  }

  function handleBlur(event) {
    if (selectElement?.contains(event.relatedTarget)) return

    isInputFocused = false
    activeIndex = -1
  }

  function handleOutsideClick(event) {
    if (!selectElement?.contains(event.target)) {
      isInputFocused = false
      activeIndex = -1
    }
  }

  function toggleSuggestions() {
    if (isInputFocused) {
      isInputFocused = false
      activeIndex = -1
    } else {
      isInputFocused = true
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
      activeIndex = -1
      inputElement?.blur()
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
    if (event.key === 'ArrowDown') {
      event.preventDefault()

      if (!isInputFocused) {
        isInputFocused = true
        activeIndex = filteredHints.length > 0 ? 0 : -1
        return
      }

      if (filteredHints.length === 0) return

      activeIndex = Math.min(activeIndex + 1, filteredHints.length - 1)
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()

      if (!isInputFocused) {
        isInputFocused = true
        activeIndex = filteredHints.length - 1
        return
      }

      if (filteredHints.length === 0) return

      activeIndex = Math.max(activeIndex - 1, 0)
    }

    if (event.key === 'Enter') {
      event.preventDefault()

      if (isInputFocused && activeIndex >= 0) {
        executeHint(filteredHints[activeIndex])
      } else {
        changeInput()
      }
    }

    if (event.key === 'Escape') {
      isInputFocused = false
      activeIndex = -1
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
        onclick={() => {
          isInputFocused = true
          inputElement?.focus()
        }}
      >
        <div class="flex w-full items-center gap-3">
          <Text class="text-xl">🔥</Text>

          <input
            bind:this={inputElement}
            bind:value={inputValue}
            oninput={handleInput}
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

        <!-- Toggle -->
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
            {#each filteredHints as item, i (item.text)}
              <button
                type="button"
                onpointerdown={(event) => event.preventDefault()}
                onclick={() => handleSuggestClick(item)}
                onmouseenter={() => (activeIndex = i)}
                class={`cursor-pointer relative flex w-full items-center justify-between rounded-lg px-4 py-3 text-left transition ${
                  activeIndex === i
                    ? 'bg-emerald-400/10 text-emerald-300'
                    : 'text-gray-300 hover:bg-emerald-400/10'
                }`}
              >
                <span>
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

    <!-- Output -->
    <Code value={contentValue} json />
  </section>
</main>
