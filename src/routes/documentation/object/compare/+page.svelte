<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'
  import SubHeader from '@/components/ui/SubHeader.svelte'

  const mainImport = `
    import { object } from 'utilfly'
  `

  const alternativeImport = `
    import { compare } from 'utilfly/object'
  `

  const codeContent = `
    import { object } from 'utilfly'

    const first = { name: 'Ada', active: true }
    const second = { name: 'Ada', active: true }
    
    object.compare(first, second)
    // true
  `
</script>

<Header>compare()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text>Compares two objects and returns true when they are equal.</Text>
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
