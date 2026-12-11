<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
   import { isNotEmpty } from 'utilfly/string'
    
    isNotEmpty('')
    // false
  `
</script>

<Header>isNotEmptyString()</Header>
<Section>
  <Text>Checks if the provided value is a non-empty string.</Text>
  <Code value={codeContent} />
</Section>
