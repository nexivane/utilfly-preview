<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { isObject } from 'utilfly/types'
    
    isObject({})
    // true
  `
</script>

<Header>isObject()</Header>
<Section>
  <Text>Checks if the provided value is an object.</Text>
  <Code value={codeContent} />
</Section>
