import type { Meta, StoryObj } from '@storybook/react'
import {
  ThemeDetailPage,
  ThemeDetailPageSkeleton,
  type ThemeIssue,
  type EnterpriseUser,
  type RelatedTheme,
  type Goal,
  type TrendDataPoint,
} from '@/src/components/organisms/theme-detail-page'

// =============================================================================
// Meta
// =============================================================================

const meta: Meta<typeof ThemeDetailPage> = {
  title: 'Organisms/ThemeDetailPage',
  component: ThemeDetailPage,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Theme Detail Page

A full-page organism component for displaying comprehensive theme information.

Per **wireframes WF-5**, the Theme Detail Page provides:
- Breadcrumb navigation context
- Theme header with name, trend direction, and key metrics
- Tab navigation: Overview, Issues, Demand Analysis, Related Themes
- Demand breakdown with enterprise user indicators
- 30-day trend sparkline visualization
- Top issues ranked by demand
- Related themes panel
- Actions: Link to Goal, Export Theme, Archive Theme

## Usage

\`\`\`tsx
import { ThemeDetailPage } from '@/src/components/organisms'

<ThemeDetailPage
  id="perf-1"
  name="Performance Issues"
  description="Issues related to speed, memory usage, and resource consumption"
  issueCount={28}
  totalDemand={231}
  confidence={85}
  trend="growing"
  trendPercentage={34}
  onIssueClick={(num) => navigate(\`/issues/\${num}\`)}
/>
\`\`\`

## Features

- **Responsive Layout**: 5-column grid on desktop, stacked on mobile
- **Tab Navigation**: Switch between Overview, Issues, Demand, and Related
- **Sparkline Chart**: SVG-based trend visualization
- **Enterprise Indicators**: Highlight business-critical themes
- **Skeleton Loading**: Smooth loading states
- **Dark Mode**: Full dark mode support
- **Accessibility**: ARIA labels, keyboard navigation, semantic markup
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    trend: {
      control: 'select',
      options: ['growing', 'stable', 'declining'],
    },
    confidence: {
      control: { type: 'range', min: 0, max: 100 },
    },
    activeTab: {
      control: 'select',
      options: ['overview', 'issues', 'demand', 'related'],
    },
    loading: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof ThemeDetailPage>

// =============================================================================
// Sample Data
// =============================================================================

const sampleTopIssues: ThemeIssue[] = [
  { number: 1234, title: 'Auth fails on Safari 16+', demand: 47, status: 'open' },
  { number: 1235, title: 'Memory leak on v2.8 with large datasets', demand: 23, status: 'open' },
  { number: 1189, title: 'Slow startup time after cold boot', demand: 18, status: 'open' },
  { number: 1156, title: 'Timeout on large data imports', demand: 15, status: 'closed' },
  { number: 1098, title: 'CPU spike during background sync', demand: 12, status: 'open' },
  { number: 1045, title: 'High memory usage in dashboard view', demand: 10, status: 'open' },
  { number: 989, title: 'Slow query performance with filters', demand: 8, status: 'closed' },
]

const sampleEnterpriseUsers: EnterpriseUser[] = [
  { name: 'acme-corp', type: 'reporter', issueCount: 3 },
  { name: 'bigco', type: 'engineer', issueCount: 2 },
  { name: 'enterprise.com', type: 'domain', issueCount: 3 },
]

const sampleRelatedThemes: RelatedTheme[] = [
  { id: 'memory-1', name: 'Memory Management', sharedIssueCount: 6 },
  { id: 'windows-1', name: 'Windows Support', sharedIssueCount: 4 },
  { id: 'startup-1', name: 'Startup Performance', sharedIssueCount: 3 },
]

const sampleGoals: Goal[] = [
  { id: 'v21', name: 'v2.1 Performance Release', targetRelease: 'January 2025' },
  { id: 'v30', name: 'v3.0 Major Rewrite', targetRelease: 'Q2 2025' },
  { id: 'docs', name: 'Documentation Overhaul', targetRelease: 'March 2025' },
]

// Generate realistic trend data (30 days)
function generateTrendData(): TrendDataPoint[] {
  const data: TrendDataPoint[] = []
  let value = 5
  for (let i = 0; i < 30; i++) {
    // Simulate growing trend with some noise
    value = Math.max(1, value + Math.random() * 3 - 1)
    data.push({
      label: `Day ${i + 1}`,
      value: Math.round(value),
    })
  }
  return data
}

const sampleTrendData = generateTrendData()

// =============================================================================
// Stories
// =============================================================================

export const Default: Story = {
  args: {
    id: 'perf-1',
    name: 'Performance Issues',
    description:
      'Issues related to speed, memory usage, and resource consumption across the application. Primarily affecting users with large datasets.',
    issueCount: 28,
    totalDemand: 231,
    confidence: 85,
    trend: 'growing',
    trendPercentage: 34,
    keywords: ['slow', 'timeout', 'memory', 'CPU', 'benchmark'],
    trendData: sampleTrendData,
    topIssues: sampleTopIssues,
    enterpriseUsers: sampleEnterpriseUsers,
    relatedThemes: sampleRelatedThemes,
    availableGoals: sampleGoals,
    uniqueCommenters: 47,
    enterpriseIndicatorCount: 8,
    totalReactions: 231,
    onTabChange: (tab) => console.log('Tab changed:', tab),
    onIssueClick: (num) => console.log('Issue clicked:', num),
    onViewAllIssues: () => console.log('View all issues clicked'),
    onRelatedThemeClick: (id) => console.log('Related theme clicked:', id),
    onLinkToGoal: (id) => console.log('Link to goal:', id),
    onExportTheme: () => console.log('Export theme clicked'),
    onArchiveTheme: () => console.log('Archive theme clicked'),
    onExplainConfidence: () => console.log('Explain confidence clicked'),
  },
}

export const WithLinkedGoal: Story = {
  name: 'With Linked Goal',
  args: {
    ...Default.args,
    linkedGoal: { id: 'v21', name: 'v2.1 Performance Release', targetRelease: 'January 2025' },
  },
}

export const StableTrend: Story = {
  name: 'Stable Trend',
  args: {
    ...Default.args,
    name: 'Authentication & Login',
    description:
      'User authentication, session management, OAuth integration. Affects login flows and security features.',
    issueCount: 12,
    totalDemand: 89,
    confidence: 78,
    trend: 'stable',
    trendPercentage: 0,
    keywords: ['login', 'auth', 'session', 'OAuth', 'token'],
  },
}

export const DecliningTrend: Story = {
  name: 'Declining Trend',
  args: {
    ...Default.args,
    name: 'Documentation',
    description: 'README, API docs, examples, guides. Documentation-related issues and improvements.',
    issueCount: 8,
    totalDemand: 34,
    confidence: 91,
    trend: 'declining',
    trendPercentage: -12,
    keywords: ['docs', 'readme', 'api', 'examples', 'guide'],
    enterpriseUsers: [],
    enterpriseIndicatorCount: 0,
  },
}

export const HighConfidence: Story = {
  name: 'High Confidence (90%+)',
  args: {
    ...Default.args,
    confidence: 95,
  },
}

export const MediumConfidence: Story = {
  name: 'Medium Confidence (50-79%)',
  args: {
    ...Default.args,
    confidence: 62,
    name: 'API Design',
    description: 'Issues related to REST API structure, endpoint design, and data formats.',
  },
}

export const LowConfidence: Story = {
  name: 'Low Confidence (<50%)',
  args: {
    ...Default.args,
    confidence: 35,
    name: 'Miscellaneous',
    description: 'Uncategorized issues that may belong to multiple themes.',
    enterpriseUsers: [],
  },
}

export const NoEnterpriseUsers: Story = {
  name: 'No Enterprise Users',
  args: {
    ...Default.args,
    enterpriseUsers: [],
    enterpriseIndicatorCount: 0,
  },
}

export const NoRelatedThemes: Story = {
  name: 'No Related Themes',
  args: {
    ...Default.args,
    relatedThemes: [],
  },
}

export const ManyIssues: Story = {
  name: 'Many Issues',
  args: {
    ...Default.args,
    issueCount: 156,
    totalDemand: 1247,
    topIssues: sampleTopIssues,
  },
}

export const FewIssues: Story = {
  name: 'Few Issues',
  args: {
    ...Default.args,
    name: 'Mobile Support',
    description: 'Mobile-specific issues and responsive design concerns.',
    issueCount: 3,
    totalDemand: 15,
    confidence: 72,
    topIssues: sampleTopIssues.slice(0, 3),
    enterpriseUsers: [],
    relatedThemes: [],
  },
}

export const NoIssues: Story = {
  name: 'No Issues (Empty)',
  args: {
    ...Default.args,
    name: 'Emerging Theme',
    description: 'A newly detected theme with no issues assigned yet.',
    issueCount: 0,
    totalDemand: 0,
    confidence: 45,
    trend: 'stable',
    topIssues: [],
    enterpriseUsers: [],
    relatedThemes: [],
    trendData: [],
  },
}

export const IssuesTab: Story = {
  name: 'Issues Tab Active',
  args: {
    ...Default.args,
    activeTab: 'issues',
  },
}

export const DemandTab: Story = {
  name: 'Demand Analysis Tab Active',
  args: {
    ...Default.args,
    activeTab: 'demand',
  },
}

export const RelatedTab: Story = {
  name: 'Related Themes Tab Active',
  args: {
    ...Default.args,
    activeTab: 'related',
  },
}

export const CustomBreadcrumbs: Story = {
  name: 'Custom Breadcrumbs',
  args: {
    ...Default.args,
    breadcrumbItems: [
      { label: 'Dashboard', href: '/' },
      { label: 'Themes', href: '/themes' },
      { label: 'Performance Issues' },
    ],
  },
}

export const Loading: Story = {
  args: {
    ...Default.args,
    loading: true,
  },
}

export const LoadingSkeleton: Story = {
  name: 'Loading Skeleton (Standalone)',
  render: () => <ThemeDetailPageSkeleton />,
}

export const NoActions: Story = {
  name: 'No Actions',
  args: {
    ...Default.args,
    availableGoals: [],
    onLinkToGoal: undefined,
    onExportTheme: undefined,
    onArchiveTheme: undefined,
  },
}

// =============================================================================
// Real-World Examples
// =============================================================================

export const RealWorld_Performance: Story = {
  name: 'Real World: Performance Theme',
  parameters: {
    docs: {
      description: {
        story:
          'A realistic performance theme based on WF-5 wireframe with growing demand from enterprise customers.',
      },
    },
  },
  args: {
    id: 'perf-issues-2024',
    name: 'Performance Issues',
    description:
      'Issues related to speed, memory usage, and resource consumption across the application. Primarily affecting users with large datasets.',
    issueCount: 28,
    totalDemand: 231,
    confidence: 85,
    trend: 'growing',
    trendPercentage: 34,
    keywords: ['slow', 'timeout', 'memory', 'CPU', 'benchmark'],
    trendData: sampleTrendData,
    topIssues: sampleTopIssues,
    enterpriseUsers: sampleEnterpriseUsers,
    relatedThemes: sampleRelatedThemes,
    availableGoals: sampleGoals,
    linkedGoal: sampleGoals[0],
    uniqueCommenters: 47,
    enterpriseIndicatorCount: 8,
    totalReactions: 231,
    onTabChange: (tab) => console.log('Tab changed:', tab),
    onIssueClick: (num) => console.log('Issue clicked:', num),
    onViewAllIssues: () => console.log('View all issues clicked'),
    onRelatedThemeClick: (id) => console.log('Related theme clicked:', id),
    onLinkToGoal: (id) => console.log('Link to goal:', id),
    onExportTheme: () => console.log('Export theme clicked'),
    onArchiveTheme: () => console.log('Archive theme clicked'),
    onExplainConfidence: () => console.log('Explain confidence clicked'),
  },
}

export const RealWorld_Authentication: Story = {
  name: 'Real World: Authentication Theme',
  parameters: {
    docs: {
      description: {
        story: 'Authentication theme with stable trend and medium enterprise impact.',
      },
    },
  },
  args: {
    id: 'auth-login-2024',
    name: 'Authentication & Login',
    description:
      'User authentication, session management, OAuth integration, and security-related login flows.',
    issueCount: 12,
    totalDemand: 89,
    confidence: 78,
    trend: 'stable',
    trendPercentage: 0,
    keywords: ['login', 'auth', 'session', 'OAuth', 'token', 'security'],
    trendData: sampleTrendData.map((d) => ({ ...d, value: d.value * 0.5 })),
    topIssues: [
      { number: 1234, title: 'Auth fails on Safari 16+', demand: 47, status: 'open' },
      { number: 1198, title: 'OAuth flow broken after update', demand: 34, status: 'open' },
      { number: 1156, title: 'Session timeout too aggressive', demand: 8, status: 'closed' },
    ],
    enterpriseUsers: [{ name: 'secure-corp', type: 'reporter', issueCount: 2 }],
    relatedThemes: [
      { id: 'security-1', name: 'Security', sharedIssueCount: 5 },
      { id: 'oauth-1', name: 'OAuth Integration', sharedIssueCount: 3 },
    ],
    availableGoals: sampleGoals,
    uniqueCommenters: 23,
    enterpriseIndicatorCount: 2,
    totalReactions: 89,
    onTabChange: (tab) => console.log('Tab changed:', tab),
    onIssueClick: (num) => console.log('Issue clicked:', num),
    onViewAllIssues: () => console.log('View all issues clicked'),
    onRelatedThemeClick: (id) => console.log('Related theme clicked:', id),
    onLinkToGoal: (id) => console.log('Link to goal:', id),
    onExportTheme: () => console.log('Export theme clicked'),
    onArchiveTheme: () => console.log('Archive theme clicked'),
    onExplainConfidence: () => console.log('Explain confidence clicked'),
  },
}

export const RealWorld_Documentation: Story = {
  name: 'Real World: Documentation Theme',
  parameters: {
    docs: {
      description: {
        story: 'Documentation theme with declining trend and high confidence.',
      },
    },
  },
  args: {
    id: 'docs-2024',
    name: 'Documentation',
    description: 'README updates, API documentation, code examples, and user guides.',
    issueCount: 8,
    totalDemand: 34,
    confidence: 91,
    trend: 'declining',
    trendPercentage: -12,
    keywords: ['docs', 'readme', 'api', 'examples', 'guide', 'tutorial'],
    trendData: sampleTrendData.map((d, i) => ({
      ...d,
      value: Math.max(1, d.value - i * 0.1),
    })),
    topIssues: [
      { number: 1237, title: 'API examples outdated for v2.x', demand: 15, status: 'open' },
      { number: 1220, title: 'Missing TypeScript types docs', demand: 12, status: 'open' },
      { number: 1198, title: 'Installation guide incomplete', demand: 7, status: 'closed' },
    ],
    enterpriseUsers: [],
    relatedThemes: [{ id: 'api-1', name: 'API Design', sharedIssueCount: 2 }],
    availableGoals: [sampleGoals[2]],
    linkedGoal: sampleGoals[2],
    uniqueCommenters: 12,
    enterpriseIndicatorCount: 0,
    totalReactions: 34,
    onTabChange: (tab) => console.log('Tab changed:', tab),
    onIssueClick: (num) => console.log('Issue clicked:', num),
    onViewAllIssues: () => console.log('View all issues clicked'),
    onRelatedThemeClick: (id) => console.log('Related theme clicked:', id),
    onLinkToGoal: (id) => console.log('Link to goal:', id),
    onExportTheme: () => console.log('Export theme clicked'),
    onArchiveTheme: () => console.log('Archive theme clicked'),
    onExplainConfidence: () => console.log('Explain confidence clicked'),
  },
}

// =============================================================================
// Dark Mode
// =============================================================================

export const DarkMode: Story = {
  name: 'Dark Mode',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  decorators: [
    (Story) => (
      <div className="dark bg-zinc-950 p-6">
        <Story />
      </div>
    ),
  ],
  args: {
    ...Default.args,
  },
}

// =============================================================================
// Responsive
// =============================================================================

export const Mobile: Story = {
  name: 'Mobile View',
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
    docs: {
      description: {
        story: 'Theme Detail Page on mobile viewport - layout stacks vertically.',
      },
    },
  },
  args: {
    ...Default.args,
  },
}

export const Tablet: Story = {
  name: 'Tablet View',
  parameters: {
    viewport: { defaultViewport: 'tablet' },
    docs: {
      description: {
        story: 'Theme Detail Page on tablet viewport.',
      },
    },
  },
  args: {
    ...Default.args,
  },
}
