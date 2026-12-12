<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { clone } from 'utilfly/array'

    const items = ['🍌', '🍎', '🍊']
    const copiedItems = clone(items)
    // ['🍌', '🍎', '🍊']
  `
</script>

<Header>clone()</Header>
<Section>
  <Text>Creates a new array with the same elements.</Text>
  <Code value={codeContent} />
</Section>
