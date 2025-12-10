import type { Meta, StoryObj } from '@storybook/react'
import {
  HealthIndicator,
  HealthIndicatorPanel,
  HealthIndicatorSkeleton,
  HealthIndicatorPanelSkeleton,
  type HealthIndicatorProps,
} from '@/src/components/molecules/health-indicator'

const meta: Meta<typeof HealthIndicator> = {
  title: 'Molecules/HealthIndicator',
  component: HealthIndicator,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Health Indicator molecule component for displaying metrics with trends.

**Design Specs:**
- Per \`wireframes WF-1\` (Dashboard Health Indicators section)
- Response Time: Shows average response time with trend
- Open Issues: Total count with stability indicator
- Stale Issues: Count of issues > 30 days with concern indicator

**Features:**
- Three size variants: sm, md, lg
- Trend direction indicators: up, down, stable
- Trend sentiment: positive (green), negative (red), neutral (gray)
- Optional sparkline visualization
- Loading skeleton states
- Panel composition for grouping metrics

**Trend Sentiment Logic:**
- \`positive\`: Good direction - typically "down is good" for response times
- \`negative\`: Bad direction - typically "up is bad" for stale issues
- \`neutral\`: No judgment on the trend direction

**Usage:**
\`\`\`tsx
<HealthIndicator
  label="Response Time"
  value="4.2"
  unit="hrs avg"
  trend="down"
  trendSentiment="positive"
  trendLabel="good"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    trend: {
      control: 'select',
      options: ['up', 'down', 'stable'],
    },
    trendSentiment: {
      control: 'select',
      options: ['positive', 'negative', 'neutral'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof HealthIndicator>

// =============================================================================
// Basic Stories
// =============================================================================

export const Default: Story = {
  args: {
    label: 'Response Time',
    value: '4.2',
    unit: 'hrs avg',
    trend: 'down',
    trendSentiment: 'positive',
    trendLabel: 'good',
  },
}

export const TrendUp: Story = {
  name: 'Trend: Up (Negative)',
  args: {
    label: 'Stale Issues',
    value: 8,
    unit: 'issues',
    trend: 'up',
    trendSentiment: 'negative',
    trendLabel: '+2 this week',
  },
}

export const TrendStable: Story = {
  name: 'Trend: Stable',
  args: {
    label: 'Open Issues',
    value: 47,
    unit: 'total',
    trend: 'stable',
    trendSentiment: 'neutral',
    trendLabel: 'stable',
  },
}

export const TrendDown: Story = {
  name: 'Trend: Down (Positive)',
  args: {
    label: 'Response Time',
    value: '18',
    unit: 'hrs avg',
    trend: 'down',
    trendSentiment: 'positive',
    trendLabel: 'good',
  },
}

// =============================================================================
// Size Variants
// =============================================================================

export const SizeSmall: Story = {
  name: 'Size: Small',
  args: {
    label: 'Response Time',
    value: '4.2',
    unit: 'hrs',
    trend: 'down',
    trendSentiment: 'positive',
    size: 'sm',
  },
}

export const SizeMedium: Story = {
  name: 'Size: Medium (Default)',
  args: {
    label: 'Response Time',
    value: '4.2',
    unit: 'hrs avg',
    trend: 'down',
    trendSentiment: 'positive',
    size: 'md',
  },
}

export const SizeLarge: Story = {
  name: 'Size: Large',
  args: {
    label: 'Response Time',
    value: '4.2',
    unit: 'hrs avg',
    trend: 'down',
    trendSentiment: 'positive',
    size: 'lg',
  },
}

export const AllSizes: Story = {
  name: 'All Sizes',
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Small</p>
        <HealthIndicator
          label="Response Time"
          value="4.2"
          unit="hrs"
          trend="down"
          trendSentiment="positive"
          trendLabel="good"
          size="sm"
        />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium</p>
        <HealthIndicator
          label="Response Time"
          value="4.2"
          unit="hrs avg"
          trend="down"
          trendSentiment="positive"
          trendLabel="good"
          size="md"
        />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Large</p>
        <HealthIndicator
          label="Response Time"
          value="4.2"
          unit="hrs avg"
          trend="down"
          trendSentiment="positive"
          trendLabel="good"
          size="lg"
        />
      </div>
    </div>
  ),
}

// =============================================================================
// With Sparkline
// =============================================================================

const sampleSparklineData = [0.3, 0.4, 0.35, 0.5, 0.45, 0.6, 0.55, 0.7, 0.65, 0.4, 0.35, 0.3]
const sampleSparklineDataUp = [0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75]
const sampleSparklineDataStable = [0.5, 0.48, 0.52, 0.49, 0.51, 0.5, 0.48, 0.52, 0.49, 0.51, 0.5, 0.49]

export const WithSparkline: Story = {
  name: 'With Sparkline (Down Trend)',
  args: {
    label: 'Response Time',
    value: '4.2',
    unit: 'hrs avg',
    trend: 'down',
    trendSentiment: 'positive',
    trendLabel: 'good',
    sparklineData: sampleSparklineData,
  },
}

export const WithSparklineUp: Story = {
  name: 'With Sparkline (Up Trend)',
  args: {
    label: 'Stale Issues',
    value: 8,
    unit: 'issues',
    trend: 'up',
    trendSentiment: 'negative',
    trendLabel: '+2 this week',
    sparklineData: sampleSparklineDataUp,
  },
}

export const WithSparklineStable: Story = {
  name: 'With Sparkline (Stable)',
  args: {
    label: 'Open Issues',
    value: 47,
    unit: 'total',
    trend: 'stable',
    trendSentiment: 'neutral',
    trendLabel: 'stable',
    sparklineData: sampleSparklineDataStable,
  },
}

// =============================================================================
// Panel Stories
// =============================================================================

const dashboardIndicators: HealthIndicatorProps[] = [
  {
    label: 'Response Time',
    value: '4.2',
    unit: 'hrs avg',
    trend: 'down',
    trendSentiment: 'positive',
    trendLabel: 'good',
    sparklineData: sampleSparklineData,
  },
  {
    label: 'Open Issues',
    value: 47,
    unit: 'total',
    trend: 'stable',
    trendSentiment: 'neutral',
    trendLabel: 'stable',
  },
  {
    label: 'Stale Issues (30+ days)',
    value: 8,
    unit: 'issues',
    trend: 'up',
    trendSentiment: 'negative',
    trendLabel: '+2 this week',
  },
]

export const Panel: Story = {
  name: 'Panel: Vertical Layout',
  render: () => (
    <div className="w-80">
      <HealthIndicatorPanel
        title="Health Indicators"
        indicators={dashboardIndicators}
        direction="vertical"
      />
    </div>
  ),
}

export const PanelHorizontal: Story = {
  name: 'Panel: Horizontal Layout',
  render: () => (
    <div className="w-full max-w-2xl">
      <HealthIndicatorPanel
        title="Health Indicators"
        indicators={dashboardIndicators}
        direction="horizontal"
      />
    </div>
  ),
}

export const PanelNoTitle: Story = {
  name: 'Panel: No Title',
  render: () => (
    <div className="w-80">
      <HealthIndicatorPanel indicators={dashboardIndicators} direction="vertical" />
    </div>
  ),
}

// =============================================================================
// Loading States
// =============================================================================

export const Loading: Story = {
  name: 'Loading: Single Indicator',
  render: () => <HealthIndicatorSkeleton />,
}

export const LoadingWithSparkline: Story = {
  name: 'Loading: With Sparkline',
  render: () => <HealthIndicatorSkeleton showSparkline />,
}

export const LoadingAllSizes: Story = {
  name: 'Loading: All Sizes',
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Small</p>
        <HealthIndicatorSkeleton size="sm" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Medium</p>
        <HealthIndicatorSkeleton size="md" />
      </div>
      <div>
        <p className="mb-2 text-xs font-medium uppercase text-zinc-500">Large</p>
        <HealthIndicatorSkeleton size="lg" />
      </div>
    </div>
  ),
}

export const LoadingPanel: Story = {
  name: 'Loading: Panel',
  render: () => (
    <div className="w-80">
      <HealthIndicatorPanelSkeleton count={3} />
    </div>
  ),
}

export const LoadingPanelWithSparklines: Story = {
  name: 'Loading: Panel with Sparklines',
  render: () => (
    <div className="w-80">
      <HealthIndicatorPanelSkeleton count={3} showSparkline />
    </div>
  ),
}

// =============================================================================
// sxtnt-specific Examples
// =============================================================================

export const SxtntDashboard: Story = {
  name: 'sxtnt: Dashboard Health Panel',
  parameters: {
    docs: {
      description: {
        story: `
Per wireframes WF-1, the Dashboard displays three key health indicators:
- **Response Time**: Average time to first response/triage
- **Open Issues**: Total count of open issues
- **Stale Issues**: Issues without activity for 30+ days
        `,
      },
    },
  },
  render: () => (
    <div className="w-80">
      <HealthIndicatorPanel
        title="Health Indicators"
        indicators={[
          {
            label: 'Response Time',
            value: '18',
            unit: 'h avg',
            trend: 'down',
            trendSentiment: 'positive',
            trendLabel: 'good',
            sparklineData: [0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.5, 0.45, 0.4, 0.35, 0.3, 0.25],
          },
          {
            label: 'Open Issues',
            value: 47,
            unit: 'total',
            trend: 'stable',
            trendSentiment: 'neutral',
            trendLabel: 'stable',
          },
          {
            label: 'Stale Issues (30+ days)',
            value: 8,
            unit: 'issues',
            trend: 'up',
            trendSentiment: 'negative',
            trendLabel: '+2 this week',
          },
        ]}
      />
    </div>
  ),
}

export const SxtntResponseTimeGood: Story = {
  name: 'sxtnt: Response Time (Good)',
  render: () => (
    <HealthIndicator
      label="Response Time"
      value="4.2"
      unit="hrs avg"
      trend="down"
      trendSentiment="positive"
      trendLabel="good"
      sparklineData={[0.7, 0.65, 0.6, 0.55, 0.5, 0.45, 0.4, 0.38, 0.35, 0.32, 0.3, 0.28]}
    />
  ),
}

export const SxtntResponseTimeConcern: Story = {
  name: 'sxtnt: Response Time (Concern)',
  render: () => (
    <HealthIndicator
      label="Response Time"
      value="72"
      unit="hrs avg"
      trend="up"
      trendSentiment="negative"
      trendLabel="+24h this week"
      sparklineData={[0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85]}
    />
  ),
}

export const SxtntOpenIssuesStable: Story = {
  name: 'sxtnt: Open Issues (Stable)',
  render: () => (
    <HealthIndicator
      label="Open Issues"
      value={47}
      unit="total"
      trend="stable"
      trendSentiment="neutral"
      trendLabel="stable"
    />
  ),
}

export const SxtntStaleIssuesConcern: Story = {
  name: 'sxtnt: Stale Issues (Concern)',
  render: () => (
    <HealthIndicator
      label="Stale Issues (30+ days)"
      value={8}
      unit="issues"
      trend="up"
      trendSentiment="negative"
      trendLabel="+2 this week"
    />
  ),
}

export const SxtntStaleIssuesGood: Story = {
  name: 'sxtnt: Stale Issues (Good)',
  render: () => (
    <HealthIndicator
      label="Stale Issues (30+ days)"
      value={2}
      unit="issues"
      trend="down"
      trendSentiment="positive"
      trendLabel="-3 this week"
    />
  ),
}

// =============================================================================
// All Trend Combinations
// =============================================================================

export const AllTrendCombinations: Story = {
  name: 'All Trend Combinations',
  parameters: {
    docs: {
      description: {
        story: `
Shows all combinations of trend direction and sentiment to demonstrate the color coding logic:
- **Positive Sentiment**: Green for both up and down (context determines meaning)
- **Negative Sentiment**: Red for both up and down (context determines meaning)
- **Neutral Sentiment**: Gray for all trends (no value judgment)
        `,
      },
    },
  },
  render: () => (
    <div className="grid grid-cols-3 gap-8">
      {/* Positive sentiment */}
      <div className="space-y-4">
        <p className="text-sm font-semibold text-green-600">Positive Sentiment</p>
        <HealthIndicator
          label="Metric (Up)"
          value="100"
          trend="up"
          trendSentiment="positive"
          trendLabel="good"
        />
        <HealthIndicator
          label="Metric (Down)"
          value="100"
          trend="down"
          trendSentiment="positive"
          trendLabel="good"
        />
        <HealthIndicator
          label="Metric (Stable)"
          value="100"
          trend="stable"
          trendSentiment="positive"
        />
      </div>

      {/* Negative sentiment */}
      <div className="space-y-4">
        <p className="text-sm font-semibold text-red-600">Negative Sentiment</p>
        <HealthIndicator
          label="Metric (Up)"
          value="100"
          trend="up"
          trendSentiment="negative"
          trendLabel="concern"
        />
        <HealthIndicator
          label="Metric (Down)"
          value="100"
          trend="down"
          trendSentiment="negative"
          trendLabel="concern"
        />
        <HealthIndicator
          label="Metric (Stable)"
          value="100"
          trend="stable"
          trendSentiment="negative"
        />
      </div>

      {/* Neutral sentiment */}
      <div className="space-y-4">
        <p className="text-sm font-semibold text-zinc-600">Neutral Sentiment</p>
        <HealthIndicator
          label="Metric (Up)"
          value="100"
          trend="up"
          trendSentiment="neutral"
        />
        <HealthIndicator
          label="Metric (Down)"
          value="100"
          trend="down"
          trendSentiment="neutral"
        />
        <HealthIndicator
          label="Metric (Stable)"
          value="100"
          trend="stable"
          trendSentiment="neutral"
          trendLabel="stable"
        />
      </div>
    </div>
  ),
}

// =============================================================================
// Dark Mode
// =============================================================================

export const DarkMode: Story = {
  name: 'Dark Mode',
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark rounded-lg bg-zinc-900 p-6">
      <HealthIndicatorPanel
        title="Health Indicators"
        indicators={[
          {
            label: 'Response Time',
            value: '4.2',
            unit: 'hrs avg',
            trend: 'down',
            trendSentiment: 'positive',
            trendLabel: 'good',
            sparklineData: sampleSparklineData,
          },
          {
            label: 'Open Issues',
            value: 47,
            unit: 'total',
            trend: 'stable',
            trendSentiment: 'neutral',
            trendLabel: 'stable',
          },
          {
            label: 'Stale Issues (30+ days)',
            value: 8,
            unit: 'issues',
            trend: 'up',
            trendSentiment: 'negative',
            trendLabel: '+2 this week',
          },
        ]}
      />
    </div>
  ),
}

// =============================================================================
// Accessibility
// =============================================================================

export const Accessibility: Story = {
  name: 'Accessibility',
  parameters: {
    docs: {
      description: {
        story: `
Health Indicator components are accessible by default:

- Uses semantic HTML structure
- Trend icons have \`aria-hidden="true"\` since they're decorative (trend info is in label)
- Sparkline SVG has \`role="img"\` and \`aria-label\`
- Loading states use \`aria-busy="true"\` and \`aria-label\`
- Color is not the only indicator of trend (icons + labels)
- Uses tabular-nums for consistent number rendering
        `,
      },
    },
  },
  render: () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-zinc-700">
          Trend information is conveyed through multiple channels:
        </p>
        <ul className="list-inside list-disc text-sm text-zinc-600">
          <li>Arrow icons indicate direction (up, down, stable)</li>
          <li>Color indicates sentiment (green = positive, red = negative)</li>
          <li>Text labels provide context ("good", "concern", "+2 this week")</li>
        </ul>
      </div>
      <HealthIndicatorPanel
        title="Health Indicators"
        indicators={dashboardIndicators}
      />
    </div>
  ),
}
