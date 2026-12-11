<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { isNotEmpty } from 'utilfly/array'
    
    isNotEmpty([])
    // false
  `
</script>

<Header>isNotEmptyArray()</Header>
<Section>
  <Text>Checks if the provided value is an array and contains at least one item.</Text>
  <Code value={codeContent} />
</Section>
