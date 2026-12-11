<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { first } from 'utilfly/array'
    const items = ['🍌', '🍎', '🍊']

    first(items) 
    // '🍌'
  `
</script>

<Header>first()</Header>
<Section>
  <Text>Gets the first element of the array.</Text>
  <Code value={codeContent} />
</Section>
