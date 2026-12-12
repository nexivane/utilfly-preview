<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { second } from 'utilfly/array'

    const items = ['🍌', '🍎', '🍊']
    second(items)
    // '🍎'
  `
</script>

<Header>second()</Header>
<Section>
  <Text>Returns the second element of an array.</Text>
  <Code value={codeContent} />
</Section>
