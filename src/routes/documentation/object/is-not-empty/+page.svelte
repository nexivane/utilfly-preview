<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
   import { isNotEmpty } from 'utilfly/object'
    
    isNotEmpty({})
    // false
  `
</script>

<Header>isNotEmptyObject()</Header>
<Section>
  <Text>Checks if the provided value is an object and contains at least one key.</Text>
  <Code value={codeContent} />
</Section>
