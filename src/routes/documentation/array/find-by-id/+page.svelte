<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { findyById } from 'utilfly/array'
  
    const items = [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Banana' },
      { id: 3, name: 'Orange' },
    ]
      
    findById(items, 2)
    // { id: 2, name: 'Banana' }
  `
</script>

<Header>findById()</Header>
<Section>
  <Text>Finds the first item in the array that has an id property matching the provided id.</Text>
  <Code value={codeContent} />
</Section>
