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
    import { findIndexById } from 'utilfly/array'
  `

  const codeContent = `
    import { array } from 'utilfly'
  
    const items = [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Banana' },
      { id: 3, name: 'Orange' },
    ]
      
    array.findIndexById(items, 2)
    // 1
  `
</script>

<Header>findIndexById()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text
    >Finds the index of the item in the array that has an id property matching the provided id.</Text
  >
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
