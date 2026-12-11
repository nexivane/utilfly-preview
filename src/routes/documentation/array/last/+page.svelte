<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { last } from 'utilfly/array'
    const items = ['🍌', '🍎', '🍊']

    last(items) 
    // '🍊'
  `
</script>

<Header>last()</Header>
<Section>
  <Text>Gets the last element of the array.</Text>
  <Code value={codeContent} />
</Section>
