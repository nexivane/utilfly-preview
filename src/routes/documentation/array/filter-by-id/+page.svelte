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
    import { filterById } from 'utilfly/array'
  `

  const codeContent = `
    import { array } from 'utilfly'
  
    const items = [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Banana' },
      { id: 3, name: 'Orange' },
    ]
      
    array.filterById(items, 2)
    // [
    //   { id: 2, name: 'Banana' }
    // ]
  `
</script>

<Header>filterById()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text>Filters the array and returns all items where the id matches the provided id.</Text>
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
