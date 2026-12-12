<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { compare } from 'utilfly/object'

    const first = { name: 'Ada', active: true }
    const second = { name: 'Ada', active: true }
    compare(first, second)
    // true
  `
</script>

<Header>compare()</Header>
<Section>
  <Text>Compares two objects and returns true when they are equal.</Text>
  <Code value={codeContent} />
</Section>
