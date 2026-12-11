<script>
  import Header from '@/components/ui/Header.svelte'
  import Text from '@/components/ui/Text.svelte'
  import Section from '@/components/ui/Section.svelte'
  import Code from '@/components/ui/Code.svelte'
  import Tag from '@/components/ui/Tag.svelte'

  const installCodeContent = `
    npm install utilfly
  `

  const registerCodeContent = `
    import { register } from 'utilfly'
    register({ identifierName: 'customId' })
  `
</script>

<Header>Installation</Header>
<Section>
  <Text>Install via npm:</Text>
  <Code value={installCodeContent} />
</Section>
<Section>
  <Text>Register component in your main file:</Text>
  <Code value={registerCodeContent} />
</Section>
<Section>
  <Text>
    <Tag>identifierName</Tag> is a needed field when you use methods like for example filter. Thanks
    to this you don't have to write
    <Tag>filter(item => item.id === id)</Tag>
    You can just write <code>filterById(id)</code>.
  </Text>
</Section>
