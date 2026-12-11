<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { isBoolean } from 'utilfly/types'
    
    isBoolean(true)
    // true
  `
</script>

<Header>isBoolean()</Header>
<Section>
  <Text>Checks if the provided value is a boolean.</Text>
  <Code value={codeContent} />
</Section>
