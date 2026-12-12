<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { unique } from 'utilfly/array'

    const items = ['🍌', '🍎', '🍌', '🍊', '🍎']
    unique(items)
    // ['🍌', '🍎', '🍊']
  `
</script>

<Header>unique()</Header>
<Section>
  <Text>Returns a new array containing only the unique elements, in their original order.</Text>
  <Code value={codeContent} />
</Section>
