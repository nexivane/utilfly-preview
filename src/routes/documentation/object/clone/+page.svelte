<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { clone } from 'utilfly/object'

    const user = { name: 'Ada', active: true }
    const copiedUser = clone(user)
    // { name: 'Ada', active: true }
  `
</script>

<Header>clone()</Header>
<Section>
  <Text>Creates a new object with the same properties.</Text>
  <Code value={codeContent} />
</Section>
