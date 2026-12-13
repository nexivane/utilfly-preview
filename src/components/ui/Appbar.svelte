<script>
  import Tag from '@/components/ui/Tag.svelte'
  import Hamburger from '@/components/appbar/Hamburger.svelte'
  import { base } from '$app/paths'

  /* global __APP_VERSION__ */
  const version = __APP_VERSION__
</script>

<header
  class="sticky top-0 z-40 flex h-[90px] items-center justify-center
  max-[800px]:px-5
  bg-[#080e20]/10
  backdrop-blur-xl
  transition-colors duration-300"
>
  <div class="flex w-[900px] items-center justify-between max-[800px]:w-full">
    <div class="text-[26px] font-light text-[#0ffa98]">utilfly</div>
    <div class="flex items-center">
      <a href={base + '/'}>
        <button
          class="mr-2.5 ml-2.5 bg-transparent text-base font-normal text-white hover:text-[#0ffa98] cursor-pointer"
          >See live</button
        >
      </a>
      <div class="mr-5 flex max-[800px]:hidden">
        <a
          href="https://www.npmjs.com/package/utilfly"
          class="ml-2.5 flex cursor-pointer justify-center border-0 bg-transparent"
        >
          <img src={base + '/npm.svg'} alt="npm" />
        </a>
        <a
          href="https://github.com/nexivane/utilfly"
          class="ml-2.5 flex cursor-pointer justify-center border-0 bg-transparent"
        >
          <img src={base + '/github.svg'} alt="github" />
        </a>
      </div>
      <div class="max-[800px]:hidden">
        <Tag small type="primary">{version}</Tag>
      </div>
      <div class="hidden max-[800px]:block">
        <Hamburger />
      </div>
    </div>
  </div>
</header>
