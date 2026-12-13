<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'
  import SubHeader from '@/components/ui/SubHeader.svelte'

  const mainImport = `
    import { array } from 'utilfly'
  `

  const alternativeImport = `
    import { isNotEmpty } from 'utilfly/array'
  `

  const codeContent = `
    import { array } from 'utilfly'
    
    array.isNotEmpty([])
    // false
  `
</script>

<Header>isNotEmptyArray()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text>Checks if the provided value is an array and contains at least one item.</Text>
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
