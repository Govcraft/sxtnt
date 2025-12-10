import type { Meta, StoryObj } from '@storybook/react'
import {
  // Navigation
  HomeIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  // Actions
  PlusIcon,
  XMarkIcon,
  CheckIcon,
  PencilIcon,
  TrashIcon,
  // Communication
  EnvelopeIcon,
  BellIcon,
  ChatBubbleLeftIcon,
  // Status
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  // Content
  DocumentIcon,
  FolderIcon,
  MagnifyingGlassIcon,
  // Users
  UserIcon,
  UserGroupIcon,
  // Data
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  // App-specific
  InboxIcon,
  RectangleStackIcon,
  FlagIcon,
  SparklesIcon,
  TagIcon,
  Cog6ToothIcon,
} from '@heroicons/react/20/solid'
import {
  HomeIcon as HomeIconOutline,
  InboxIcon as InboxIconOutline,
  DocumentIcon as DocumentIconOutline,
} from '@heroicons/react/24/outline'

/**
 * ## Icon System
 *
 * sxtnt uses [Heroicons](https://heroicons.com/) as its icon library, providing a consistent
 * visual language across the application.
 *
 * ### Icon Packages
 *
 * Heroicons provides three styles:
 * - `@heroicons/react/20/solid` - 20px solid icons (primary usage)
 * - `@heroicons/react/24/solid` - 24px solid icons
 * - `@heroicons/react/24/outline` - 24px outline icons
 *
 * ### Usage with Catalyst Components
 *
 * When using icons inside Catalyst components (Button, Badge, etc.), always add
 * the `data-slot="icon"` attribute:
 *
 * ```tsx
 * import { PlusIcon } from '@heroicons/react/20/solid'
 *
 * <Button>
 *   <PlusIcon data-slot="icon" />
 *   Add Item
 * </Button>
 * ```
 *
 * ### Sizing Guidelines
 *
 * | Size | Class | Usage |
 * |------|-------|-------|
 * | xs | `size-3` (12px) | Inline with text-xs |
 * | sm | `size-4` (16px) | Badges, inline text |
 * | md | `size-5` (20px) | Buttons, inputs (default) |
 * | lg | `size-6` (24px) | Headers, emphasis |
 * | xl | `size-8` (32px) | Empty states |
 *
 * ### Accessibility
 *
 * - Icons with text labels should have `aria-hidden="true"`
 * - Icon-only buttons must have `aria-label` describing the action
 */
const meta: Meta = {
  title: 'Atoms/Icon',
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj

// Helper component to display icons in a grid
function IconGrid({
  children,
  title,
}: {
  children: React.ReactNode
  title?: string
}) {
  return (
    <div className="space-y-3">
      {title && (
        <h3 className="text-sm font-medium text-slate-700">{title}</h3>
      )}
      <div className="grid grid-cols-4 gap-4 sm:grid-cols-6 md:grid-cols-8">
        {children}
      </div>
    </div>
  )
}

// Helper component to display a single icon with label
function IconDisplay({
  icon: Icon,
  name,
  className = 'size-5',
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  name: string
  className?: string
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-3 hover:bg-slate-50">
      <Icon className={`text-slate-700 ${className}`} aria-hidden="true" />
      <span className="text-center font-mono text-xs text-slate-500">
        {name}
      </span>
    </div>
  )
}

/**
 * The standard icon sizes used throughout the application.
 * Each size corresponds to a specific Tailwind `size-*` class.
 */
export const Sizes: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="px-4 py-2 text-left font-medium text-slate-700">
                Size
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-700">
                Class
              </th>
              <th className="px-4 py-2 text-left font-medium text-slate-700">
                Pixels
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
              <td className="px-4 py-3 font-medium">xs</td>
              <td className="px-4 py-3 font-mono text-slate-600">size-3</td>
              <td className="px-4 py-3 text-slate-600">12px</td>
              <td className="px-4 py-3">
                <CheckIcon className="size-3 text-slate-700" />
              </td>
              <td className="px-4 py-3 text-slate-600">
                Inline with text-xs
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">sm</td>
              <td className="px-4 py-3 font-mono text-slate-600">size-4</td>
              <td className="px-4 py-3 text-slate-600">16px</td>
              <td className="px-4 py-3">
                <CheckIcon className="size-4 text-slate-700" />
              </td>
              <td className="px-4 py-3 text-slate-600">Badges, inline</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">md</td>
              <td className="px-4 py-3 font-mono text-slate-600">size-5</td>
              <td className="px-4 py-3 text-slate-600">20px</td>
              <td className="px-4 py-3">
                <CheckIcon className="size-5 text-slate-700" />
              </td>
              <td className="px-4 py-3 text-slate-600">
                Buttons, inputs (default)
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">lg</td>
              <td className="px-4 py-3 font-mono text-slate-600">size-6</td>
              <td className="px-4 py-3 text-slate-600">24px</td>
              <td className="px-4 py-3">
                <CheckIcon className="size-6 text-slate-700" />
              </td>
              <td className="px-4 py-3 text-slate-600">Headers, emphasis</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium">xl</td>
              <td className="px-4 py-3 font-mono text-slate-600">size-8</td>
              <td className="px-4 py-3 text-slate-600">32px</td>
              <td className="px-4 py-3">
                <CheckIcon className="size-8 text-slate-700" />
              </td>
              <td className="px-4 py-3 text-slate-600">Empty states</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  ),
}

/**
 * Icons inherit their color from the parent text color.
 * Use Tailwind's text color classes to change icon colors.
 */
export const Colors: Story = {
  render: () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <HomeIcon className="size-6 text-slate-500" />
          <span className="text-xs text-slate-500">Default</span>
          <code className="text-xs text-slate-400">text-slate-500</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <HomeIcon className="size-6 text-slate-700 hover:text-slate-900" />
          <span className="text-xs text-slate-500">Interactive</span>
          <code className="text-xs text-slate-400">hover:text-slate-700</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <CheckCircleIcon className="size-6 text-green-500" />
          <span className="text-xs text-slate-500">Success</span>
          <code className="text-xs text-slate-400">text-green-500</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <ExclamationTriangleIcon className="size-6 text-amber-500" />
          <span className="text-xs text-slate-500">Warning</span>
          <code className="text-xs text-slate-400">text-amber-500</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <ExclamationCircleIcon className="size-6 text-red-500" />
          <span className="text-xs text-slate-500">Error</span>
          <code className="text-xs text-slate-400">text-red-500</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <InformationCircleIcon className="size-6 text-blue-500" />
          <span className="text-xs text-slate-500">Info</span>
          <code className="text-xs text-slate-400">text-blue-500</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <ArrowTrendingUpIcon className="size-6 text-emerald-500" />
          <span className="text-xs text-slate-500">Positive Trend</span>
          <code className="text-xs text-slate-400">text-emerald-500</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <ArrowTrendingDownIcon className="size-6 text-rose-500" />
          <span className="text-xs text-slate-500">Negative Trend</span>
          <code className="text-xs text-slate-400">text-rose-500</code>
        </div>
      </div>
    </div>
  ),
}

/**
 * Icons support hover animations for interactive states.
 * Use Tailwind's transform utilities combined with transition classes.
 */
export const Motion: Story = {
  render: () => (
    <div className="space-y-6">
      <p className="text-sm text-slate-600">
        Hover over the icons to see the animations in action.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <HomeIcon
              className="size-6 text-slate-500 transition-transform duration-150 ease-out hover:scale-110"
              aria-hidden="true"
            />
          </button>
          <span className="text-xs text-slate-500">Hover Scale</span>
          <code className="text-xs text-slate-400">hover:scale-110</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <HomeIcon
              className="size-6 text-slate-500 transition-transform duration-100 ease-in active:scale-95"
              aria-hidden="true"
            />
          </button>
          <span className="text-xs text-slate-500">Press Scale</span>
          <code className="text-xs text-slate-400">active:scale-95</code>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-slate-200 p-4">
          <div className="rounded-lg p-2">
            <Cog6ToothIcon
              className="size-6 animate-spin text-slate-500 [animation-duration:1000ms]"
              aria-hidden="true"
            />
          </div>
          <span className="text-xs text-slate-500">Loading Spin</span>
          <code className="text-xs text-slate-400">animate-spin</code>
        </div>
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm text-amber-800">
          <strong>Reduced Motion:</strong> Always provide alternatives for users
          who prefer reduced motion. Use{' '}
          <code className="rounded bg-amber-100 px-1">
            motion-safe:animate-spin
          </code>{' '}
          or check{' '}
          <code className="rounded bg-amber-100 px-1">
            prefers-reduced-motion
          </code>
          .
        </p>
      </div>
    </div>
  ),
}

/**
 * Solid icons (filled) are used for most UI elements.
 * Import from `@heroicons/react/20/solid` for 20px icons.
 */
export const NavigationIcons: Story = {
  render: () => (
    <IconGrid title="Navigation & Direction">
      <IconDisplay icon={HomeIcon} name="Home" />
      <IconDisplay icon={ArrowLeftIcon} name="ArrowLeft" />
      <IconDisplay icon={ArrowRightIcon} name="ArrowRight" />
      <IconDisplay icon={ChevronDownIcon} name="ChevronDown" />
      <IconDisplay icon={ChevronRightIcon} name="ChevronRight" />
    </IconGrid>
  ),
}

/**
 * Action icons for buttons and interactive elements.
 */
export const ActionIcons: Story = {
  render: () => (
    <IconGrid title="Actions">
      <IconDisplay icon={PlusIcon} name="Plus" />
      <IconDisplay icon={XMarkIcon} name="XMark" />
      <IconDisplay icon={CheckIcon} name="Check" />
      <IconDisplay icon={PencilIcon} name="Pencil" />
      <IconDisplay icon={TrashIcon} name="Trash" />
      <IconDisplay icon={MagnifyingGlassIcon} name="MagnifyingGlass" />
    </IconGrid>
  ),
}

/**
 * Status icons for feedback and alerts.
 */
export const StatusIcons: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="flex flex-col items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4">
          <CheckCircleIcon className="size-6 text-green-500" />
          <span className="text-xs font-medium text-green-700">Success</span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-4">
          <ExclamationTriangleIcon className="size-6 text-amber-500" />
          <span className="text-xs font-medium text-amber-700">Warning</span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4">
          <ExclamationCircleIcon className="size-6 text-red-500" />
          <span className="text-xs font-medium text-red-700">Error</span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <InformationCircleIcon className="size-6 text-blue-500" />
          <span className="text-xs font-medium text-blue-700">Info</span>
        </div>
      </div>
    </div>
  ),
}

/**
 * Trend icons for data visualization.
 */
export const TrendIcons: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
        <ArrowTrendingUpIcon className="size-5 text-emerald-600" />
        <span className="text-sm font-medium text-emerald-700">Growing</span>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <ChartBarIcon className="size-5 text-slate-600" />
        <span className="text-sm font-medium text-slate-700">Stable</span>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4">
        <ArrowTrendingDownIcon className="size-5 text-rose-600" />
        <span className="text-sm font-medium text-rose-700">Declining</span>
      </div>
    </div>
  ),
}

/**
 * Application-specific icons used in sxtnt navigation and features.
 */
export const ApplicationIcons: Story = {
  render: () => (
    <IconGrid title="sxtnt Application Icons">
      <IconDisplay icon={HomeIcon} name="Dashboard" />
      <IconDisplay icon={InboxIcon} name="Triage" />
      <IconDisplay icon={RectangleStackIcon} name="Themes" />
      <IconDisplay icon={FlagIcon} name="Roadmap" />
      <IconDisplay icon={SparklesIcon} name="AI" />
      <IconDisplay icon={TagIcon} name="Tags" />
      <IconDisplay icon={Cog6ToothIcon} name="Settings" />
      <IconDisplay icon={BellIcon} name="Notifications" />
    </IconGrid>
  ),
}

/**
 * Content and document-related icons.
 */
export const ContentIcons: Story = {
  render: () => (
    <IconGrid title="Content & Documents">
      <IconDisplay icon={DocumentIcon} name="Document" />
      <IconDisplay icon={FolderIcon} name="Folder" />
      <IconDisplay icon={EnvelopeIcon} name="Envelope" />
      <IconDisplay icon={ChatBubbleLeftIcon} name="ChatBubble" />
      <IconDisplay icon={UserIcon} name="User" />
      <IconDisplay icon={UserGroupIcon} name="UserGroup" />
    </IconGrid>
  ),
}

/**
 * Outline icons provide a lighter visual weight.
 * Use for secondary actions or to reduce visual noise.
 * Import from `@heroicons/react/24/outline`.
 */
export const OutlineIcons: Story = {
  render: () => (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Outline icons have a lighter visual weight. Use them for secondary UI
        elements or inactive states.
      </p>
      <IconGrid title="24px Outline Icons">
        <IconDisplay icon={HomeIconOutline} name="Home" className="size-6" />
        <IconDisplay icon={InboxIconOutline} name="Inbox" className="size-6" />
        <IconDisplay
          icon={DocumentIconOutline}
          name="Document"
          className="size-6"
        />
      </IconGrid>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm text-slate-600">
          <strong>Import path:</strong>{' '}
          <code className="rounded bg-slate-100 px-1">
            @heroicons/react/24/outline
          </code>
        </p>
      </div>
    </div>
  ),
}

/**
 * Best practices for accessibility when using icons.
 */
export const Accessibility: Story = {
  render: () => (
    <div className="max-w-2xl space-y-6">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">
          Icons with Text Labels
        </h3>
        <p className="text-sm text-slate-600">
          When an icon accompanies text, mark it as decorative:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          {`<button>
  <PlusIcon aria-hidden="true" />
  Add Item
</button>`}
        </pre>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">Icon-Only Buttons</h3>
        <p className="text-sm text-slate-600">
          Icon-only buttons must have an accessible label:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          {`<button aria-label="Close dialog">
  <XMarkIcon aria-hidden="true" />
</button>

{/* Or with sr-only text */}
<button>
  <XMarkIcon aria-hidden="true" />
  <span className="sr-only">Close dialog</span>
</button>`}
        </pre>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-slate-700">
          With Catalyst Components
        </h3>
        <p className="text-sm text-slate-600">
          Use the <code className="rounded bg-slate-100 px-1">data-slot</code>{' '}
          attribute for proper icon styling in Catalyst components:
        </p>
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
          {`import { PlusIcon } from '@heroicons/react/20/solid'

<Button color="blue">
  <PlusIcon data-slot="icon" />
  Add Item
</Button>

<Badge color="green">
  <CheckIcon data-slot="icon" className="size-3" />
  Verified
</Badge>`}
        </pre>
      </div>
    </div>
  ),
}
