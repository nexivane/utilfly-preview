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
    import { clone } from 'utilfly/object'
  `

  const codeContent = `
    import { object } from 'utilfly'

    const user = { name: 'Ada', active: true }
    
    const copiedUser = object.clone(user)
    // { name: 'Ada', active: true }
  `
</script>

<Header>clone()</Header>
<Section>
  <SubHeader>Description</SubHeader>
  <Text>Creates a new object with the same properties.</Text>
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
