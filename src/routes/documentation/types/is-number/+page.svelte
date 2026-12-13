<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'
  import SubHeader from '@/components/ui/SubHeader.svelte'

  const mainImport = `
    import { types } from 'utilfly'
  `

  const alternativeImport = `
    import { isNumber } from 'utilfly/types'
  `

  const codeContent = `
    import { types } from 'utilfly'
    
    types.isNumber(2)
    // true
  `
</script>

<Header>isNumber()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text>Checks if the provided value is a number.</Text>
</Section>
<Section>
  <SubHeader>Usage</SubHeader>
  <Code value={mainImport} />
  <Text>Alternatively, import the function directly:</Text>
  <Code value={alternativeImport} />
</Section>
<Section>
  <SubHeader>Example</SubHeader>
  <Code value={codeContent} />
</Section>
