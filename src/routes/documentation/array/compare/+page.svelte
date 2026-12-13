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
    import { compare } from 'utilfly/array'
  `

  const codeContent = `
    import { array } from 'utilfly'

    const arr1 = [{ id: 1, name: 'Apple' }]
    const arr2 = [{ id: 1 }]

    array.compare(arr1, arr2)
    // false
  `
</script>

<Header>compare()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text
    >Compares two arrays to see if they are equal in terms of length and content. Feature compares
    nested data structures recursively.</Text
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
