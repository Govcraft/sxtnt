import type { Meta, StoryObj } from '@storybook/react'
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid'
import { Link } from '@/src/components/atoms/link'

/**
 * ## Link Component
 *
 * The Link component provides styled anchor links with consistent hover and focus states.
 * It wraps the native `<a>` element with Headless UI's `DataInteractive` for enhanced
 * accessibility and interaction states.
 *
 * ### Usage
 *
 * ```tsx
 * import { Link } from '@/src/components/atoms/link'
 *
 * <Link href="/dashboard">Go to Dashboard</Link>
 * ```
 *
 * ### Navigation vs External Links
 *
 * - **Internal navigation**: Use for in-app routing
 * - **External links**: Add `target="_blank"` and `rel="noopener noreferrer"`
 *
 * ### Accessibility
 *
 * - Links have visible focus indicators (ring-2 blue-500)
 * - External links should include visual indicator and screen reader text
 * - Links must have descriptive text (avoid "click here")
 *
 * ### Integration with Next.js
 *
 * For client-side routing, wrap with Next.js Link component:
 *
 * ```tsx
 * import NextLink from 'next/link'
 * import { Link } from '@/src/components/atoms/link'
 *
 * <NextLink href="/dashboard" legacyBehavior passHref>
 *   <Link>Dashboard</Link>
 * </NextLink>
 * ```
 */
const meta: Meta<typeof Link> = {
  title: 'Atoms/Link',
  component: Link,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    href: {
      control: 'text',
      description: 'The URL the link points to',
    },
    target: {
      control: 'select',
      options: ['_self', '_blank', '_parent', '_top'],
      description: 'Where to open the linked document',
    },
    children: {
      control: 'text',
      description: 'Link text content',
    },
  },
}

export default meta
type Story = StoryObj<typeof Link>

/**
 * The default link style uses the primary blue color with underline on hover.
 */
export const Default: Story = {
  args: {
    href: '#',
    children: 'Default Link',
  },
  render: (args) => (
    <Link
      {...args}
      className="text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    />
  ),
}

/**
 * Links that open in a new tab should include a visual indicator
 * and appropriate rel attributes for security.
 */
export const ExternalLink: Story = {
  args: {
    href: 'https://github.com',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  render: (args) => (
    <Link
      {...args}
      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    >
      View on GitHub
      <ArrowTopRightOnSquareIcon className="size-4" aria-hidden="true" />
      <span className="sr-only">(opens in new tab)</span>
    </Link>
  ),
}

/**
 * Secondary links use a muted color for less visual emphasis.
 * Useful for metadata, breadcrumbs, and supporting navigation.
 */
export const SecondaryLink: Story = {
  args: {
    href: '#',
    children: 'Secondary Link',
  },
  render: (args) => (
    <Link
      {...args}
      className="text-slate-500 hover:text-slate-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
    />
  ),
}

/**
 * Inline links within body text should be clearly distinguishable
 * while maintaining readability.
 */
export const InlineLink: Story = {
  render: () => (
    <p className="max-w-md text-slate-600">
      This issue is related to{' '}
      <Link
        href="#"
        className="text-blue-600 underline decoration-blue-300 underline-offset-2 hover:text-blue-800 hover:decoration-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        performance optimization
      </Link>{' '}
      and has been linked to the{' '}
      <Link
        href="#"
        className="text-blue-600 underline decoration-blue-300 underline-offset-2 hover:text-blue-800 hover:decoration-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Windows Support
      </Link>{' '}
      theme.
    </p>
  ),
}

/**
 * Navigation links in headers and sidebars typically don't have underlines
 * and rely on background color changes for hover state.
 */
export const NavigationLink: Story = {
  render: () => (
    <nav className="flex gap-4">
      <Link
        href="#"
        className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Dashboard
      </Link>
      <Link
        href="#"
        className="rounded-md px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-current="page"
      >
        Themes
      </Link>
      <Link
        href="#"
        className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Issues
      </Link>
      <Link
        href="#"
        className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Roadmap
      </Link>
    </nav>
  ),
}

/**
 * Breadcrumb links showing the navigation path.
 * Uses smaller text and muted colors per design specs.
 */
export const BreadcrumbLinks: Story = {
  render: () => (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
      <Link
        href="#"
        className="text-slate-500 hover:text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Dashboard
      </Link>
      <span className="text-slate-400" aria-hidden="true">
        &gt;
      </span>
      <Link
        href="#"
        className="text-slate-500 hover:text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Issues
      </Link>
      <span className="text-slate-400" aria-hidden="true">
        &gt;
      </span>
      <span className="text-slate-700 font-medium">#234</span>
    </nav>
  ),
}

/**
 * Issue reference links use monospace font for the issue number.
 */
export const IssueReferenceLink: Story = {
  render: () => (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Link
          href="#"
          className="font-mono text-sm text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          #234
        </Link>
        <span className="text-slate-600">Application becomes slow with large datasets</span>
      </div>
      <div className="flex items-center gap-2">
        <Link
          href="#"
          className="font-mono text-sm text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          #189
        </Link>
        <span className="text-slate-600">Memory leak in data processing</span>
      </div>
      <div className="flex items-center gap-2">
        <Link
          href="#"
          className="font-mono text-sm text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          #156
        </Link>
        <span className="text-slate-600">Slow startup time on Windows</span>
      </div>
    </div>
  ),
}

/**
 * Links should have visible focus states that meet accessibility requirements.
 * Focus indicator is a 2px ring with 2px offset.
 */
export const FocusStates: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">
          Tab through to see focus states
        </h3>
        <div className="flex gap-4">
          <Link
            href="#"
            className="text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Primary Link
          </Link>
          <Link
            href="#"
            className="text-slate-500 hover:text-slate-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Secondary Link
          </Link>
          <Link
            href="#"
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Navigation Link
          </Link>
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm text-slate-600">
          <strong>Focus Requirements:</strong> All links have a 2px ring with
          blue-500 color and 2px offset, meeting WCAG 2.1 AA contrast
          requirements for focus indicators.
        </p>
      </div>
    </div>
  ),
}

/**
 * All link color variations showing the different semantic uses.
 */
export const AllVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="px-4 py-2 text-left font-medium text-slate-700">
                Variant
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-700">
                Example
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-700">
                Usage
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-4 py-3 font-medium">Primary</td>
              <td className="px-4 py-3">
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  View issue
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">
                Main navigation, action links
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Secondary</td>
              <td className="px-4 py-3">
                <Link
                  href="#"
                  className="text-slate-500 hover:text-slate-700 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  View details
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">
                Metadata, secondary actions
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Inline</td>
              <td className="px-4 py-3">
                <span className="text-slate-600">
                  Related to{' '}
                  <Link
                    href="#"
                    className="text-blue-600 underline decoration-blue-300 underline-offset-2 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    performance
                  </Link>
                </span>
              </td>
              <td className="px-4 py-3 text-slate-600">
                Links within body text
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Navigation</td>
              <td className="px-4 py-3">
                <Link
                  href="#"
                  className="rounded-md px-3 py-1 text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Dashboard
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">
                Header/sidebar navigation
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">Issue Reference</td>
              <td className="px-4 py-3">
                <Link
                  href="#"
                  className="font-mono text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  #234
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">
                Issue/PR number links
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">External</td>
              <td className="px-4 py-3">
                <Link
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  GitHub
                  <ArrowTopRightOnSquareIcon
                    className="size-3"
                    aria-hidden="true"
                  />
                </Link>
              </td>
              <td className="px-4 py-3 text-slate-600">
                Links opening in new tab
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  ),
}

/**
 * Best practices for accessibility when using links.
 */
export const Accessibility: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">
          Descriptive Link Text
        </h3>
        <p className="text-sm text-slate-600">
          Avoid generic text like &quot;click here&quot;. Use descriptive text that
          explains where the link goes:
        </p>
        <div className="grid grid-cols-2 gap-4 rounded-lg border border-slate-200 p-4">
          <div>
            <span className="text-xs font-medium text-red-600">Avoid</span>
            <p className="mt-1 text-sm text-slate-600">
              To learn more,{' '}
              <Link
                href="#"
                className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                click here
              </Link>
              .
            </p>
          </div>
          <div>
            <span className="text-xs font-medium text-green-600">Better</span>
            <p className="mt-1 text-sm text-slate-600">
              Learn more about{' '}
              <Link
                href="#"
                className="text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                demand signals and prioritization
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">External Links</h3>
        <p className="text-sm text-slate-600">
          External links should indicate they open in a new tab:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          {`<Link
  href="https://github.com"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-1"
>
  View on GitHub
  <ArrowTopRightOnSquareIcon aria-hidden="true" />
  <span className="sr-only">(opens in new tab)</span>
</Link>`}
        </pre>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">
          Focus Indicators
        </h3>
        <p className="text-sm text-slate-600">
          All links must have visible focus indicators for keyboard navigation:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          {`<Link
  href="#"
  className="
    text-blue-600
    hover:text-blue-800
    hover:underline
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
    focus:ring-offset-2
  "
>
  Accessible Link
</Link>`}
        </pre>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">
          Current Page Indication
        </h3>
        <p className="text-sm text-slate-600">
          Navigation links should indicate the current page:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          {`<Link
  href="/themes"
  aria-current="page"
  className="text-blue-700 bg-blue-50"
>
  Themes
</Link>`}
        </pre>
      </div>
    </div>
  ),
}
