<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { filterById } from 'utilfly/array'
  
    const items = [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Banana' },
      { id: 3, name: 'Orange' },
    ]
      
    filterById(items, 2)
    // [
    //   { id: 2, name: 'Banana' }
    // ]
  `
</script>

<Header>filterById()</Header>
<Section>
  <Text>Filters the array and returns all items where the id matches the provided id.</Text>
  <Code value={codeContent} />
</Section>
