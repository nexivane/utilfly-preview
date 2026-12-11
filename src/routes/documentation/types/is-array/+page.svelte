<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { isArray } from 'utilfly/types'
    
    isArray([])
    // true
  `
</script>

<Header>isArray()</Header>
<Section>
  <Text>Checks if the provided value is an array.</Text>
  <Code value={codeContent} />
</Section>
