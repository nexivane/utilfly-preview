<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { findIndexById } from 'utilfly/array'
  
    const items = [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Banana' },
      { id: 3, name: 'Orange' },
    ]
      
    findIndexById(items, 2)
    // 1
  `
</script>

<Header>findIndexById()</Header>
<Section>
  <Text
    >Finds the index of the item in the array that has an id property matching the provided id.</Text
  >
  <Code value={codeContent} />
</Section>
