<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'

  const codeContent = `
    import { compare } from 'utilfly/array'

    const arr1 = [{ id: 1, name: 'Apple' }]
    const arr2 = [{ id: 1 }]

    compare(arr1, arr2)
    // false
  `
</script>

<Header>compare()</Header>
<Section>
  <Text
    >Compares two arrays to see if they are equal in terms of length and content. Feature compares
    nested data structures recursively.</Text
  >
  <Code value={codeContent} />
</Section>
