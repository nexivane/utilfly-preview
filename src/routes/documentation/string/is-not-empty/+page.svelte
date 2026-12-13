<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'
  import SubHeader from '@/components/ui/SubHeader.svelte'

  const mainImport = `
    import { string } from 'utilfly'
  `

  const alternativeImport = `
    import { isNotEmpty } from 'utilfly/string'
  `

  const codeContent = `
   import { string } from 'utilfly'
    
    string.isNotEmpty('')
    // false
  `
</script>

<Header>isNotEmptyString()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text>Checks if the provided value is a non-empty string.</Text>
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
