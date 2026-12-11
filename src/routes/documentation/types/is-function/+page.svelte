<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { isFunction } from 'utilfly/types'
    
    isFunction(() => {})
    // true
      `
</script>

<Header>isFunction()</Header>
<Section>
  <Text>Checks if the provided value is a function.</Text>
  <Code value={codeContent} />
</Section>
