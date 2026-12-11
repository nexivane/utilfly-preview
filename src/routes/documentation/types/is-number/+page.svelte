<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { isNumber } from 'utilfly/types'
    
    isNumber(2)
    // true
  `
</script>

<Header>isNumber()</Header>
<Section>
  <Text>Checks if the provided value is a number.</Text>
  <Code value={codeContent} />
</Section>
