<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { isString } from 'utilfly/types'
    
    isString('')
    // true
  `
</script>

<Header>isString()</Header>
<Section>
  <Text>Checks if the provided value is a string.</Text>
  <Code value={codeContent} />
</Section>
