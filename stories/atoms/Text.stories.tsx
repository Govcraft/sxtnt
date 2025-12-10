import type { Meta, StoryObj } from '@storybook/react'
import { Text, TextLink, Strong, Code } from '@/src/components/atoms/text'

const meta: Meta<typeof Text> = {
  title: 'Atoms/Text',
  component: Text,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Text>

export const Default: Story = {
  args: {
    children: 'This is body text using the Text component. It provides consistent styling for paragraph content throughout the application.',
  },
}

export const WithLink: Story = {
  render: () => (
    <Text>
      Read more about our <TextLink href="#">privacy policy</TextLink> and{' '}
      <TextLink href="#">terms of service</TextLink>.
    </Text>
  ),
}

export const WithStrong: Story = {
  render: () => (
    <Text>
      This text contains <Strong>emphasized content</Strong> that stands out from the rest.
    </Text>
  ),
}

export const WithCode: Story = {
  render: () => (
    <Text>
      Run <Code>npm install sxtnt</Code> to install the package, then use{' '}
      <Code>import {'{'} analyze {'}'} from &apos;sxtnt&apos;</Code> in your code.
    </Text>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">Text</h3>
        <Text>
          Regular body text for descriptions and content. Uses zinc-500 on light backgrounds
          for optimal readability.
        </Text>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">TextLink</h3>
        <Text>
          Click <TextLink href="#">this link</TextLink> to navigate somewhere.
        </Text>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">Strong</h3>
        <Text>
          Here is some <Strong>strongly emphasized</Strong> text within a paragraph.
        </Text>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">Code</h3>
        <Text>
          Use <Code>const value = getData()</Code> to fetch the data.
        </Text>
      </div>
    </div>
  ),
}

export const Combined: Story = {
  render: () => (
    <Text>
      The <Strong>sxtnt</Strong> project helps maintainers <TextLink href="#">analyze issues</TextLink>{' '}
      and prioritize work. Install with <Code>npm install sxtnt</Code> and get started today.
    </Text>
  ),
}

export const InContext: Story = {
  render: () => (
    <div className="max-w-prose space-y-4">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Getting Started</h2>

      <Text>
        Welcome to sxtnt, the <Strong>open source maintainer productivity tool</Strong>.
        This tool helps you understand what matters most across your repository&apos;s issues.
      </Text>

      <Text>
        To get started, install the <TextLink href="#">GitHub App</TextLink> and connect your repository.
        The initial analysis takes about <Strong>2-3 minutes</Strong> depending on your issue count.
      </Text>

      <Text>
        Once connected, you can configure settings via the <Code>.sxtnt.yml</Code> file in your
        repository root. See our <TextLink href="#">configuration guide</TextLink> for details.
      </Text>
    </div>
  ),
}

export const IssueNumber: Story = {
  render: () => (
    <Text>
      Related to <Code className="font-mono">#234</Code> and <Code className="font-mono">#189</Code>.
    </Text>
  ),
}
