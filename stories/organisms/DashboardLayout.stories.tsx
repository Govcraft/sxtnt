import type { Meta, StoryObj } from '@storybook/react'
import { HomeIcon, InboxIcon, RectangleStackIcon, FlagIcon, SparklesIcon } from '@heroicons/react/20/solid'
import {
  Sidebar,
  SidebarHeader,
  SidebarBody,
  SidebarFooter,
  SidebarSection,
  SidebarDivider,
  SidebarSpacer,
  SidebarHeading,
  SidebarItem,
  SidebarLabel,
} from '@/src/components/organisms'
import { TriageQueue, type TriageIssue, createDefaultBulkActions } from '@/src/components/organisms/triage-queue'
import { ThemeCard } from '@/src/components/molecules/theme-card'
import { GoalCard } from '@/src/components/molecules/goal-card'
import { Avatar } from '@/src/components/atoms/avatar'
import { Heading, Subheading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Badge } from '@/src/components/atoms/badge'
import { useState } from 'react'

const meta: Meta = {
  title: 'Organisms/DashboardLayout',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Dashboard Layout Composition

Demonstrates the complete dashboard layout using sxtnt's atomic components:
- Sidebar navigation (organism)
- Triage Queue (organism)
- Theme cards (molecules)
- Goal cards (molecules)
- Stats widgets using atoms

This is the primary view maintainers see when they open sxtnt.
        `,
      },
    },
  },
}

export default meta

const sampleIssues: TriageIssue[] = [
  {
    id: '234',
    issueNumber: 234,
    title: 'Application becomes slow with large datasets',
    summary: 'Users report timeout when dataset exceeds 10k rows.',
    demandSignal: 'high',
    issueType: 'bug',
    themeName: 'Performance',
    timeAgo: '2d ago',
    reactionCount: 47,
    commentCount: 12,
    reporterUsername: 'johndoe',
  },
  {
    id: '231',
    issueNumber: 231,
    title: 'Windows: Path separator causes import failures',
    demandSignal: 'high',
    issueType: 'bug',
    themeName: 'Windows Support',
    timeAgo: '3d ago',
    reactionCount: 23,
    commentCount: 8,
    reporterUsername: 'windowsdev',
  },
  {
    id: '228',
    issueNumber: 228,
    title: 'Add export to CSV functionality',
    demandSignal: 'medium',
    issueType: 'feature',
    timeAgo: '4d ago',
    reactionCount: 15,
    commentCount: 5,
    reporterUsername: 'analyst',
  },
]

function DashboardSidebar() {
  return (
    <Sidebar className="w-64 border-r border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <SidebarHeader>
        <SidebarSection>
          <SidebarItem href="#">
            <span className="text-lg font-bold text-blue-600">sxtnt</span>
            <span className="ml-2 text-sm text-zinc-500">owner/repo</span>
          </SidebarItem>
        </SidebarSection>
      </SidebarHeader>

      <SidebarBody>
        <SidebarSection>
          <SidebarItem href="#" current>
            <HomeIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Dashboard</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <InboxIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Triage Queue</SidebarLabel>
            <Badge color="red" className="ml-auto">12</Badge>
          </SidebarItem>
        </SidebarSection>

        <SidebarDivider />

        <SidebarSection>
          <SidebarHeading>Intelligence</SidebarHeading>
          <SidebarItem href="#">
            <RectangleStackIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Themes</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#">
            <SparklesIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Summaries</SidebarLabel>
          </SidebarItem>
        </SidebarSection>

        <SidebarDivider />

        <SidebarSection>
          <SidebarHeading>Planning</SidebarHeading>
          <SidebarItem href="#">
            <FlagIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Roadmap</SidebarLabel>
          </SidebarItem>
        </SidebarSection>

        <SidebarSpacer />
      </SidebarBody>

      <SidebarFooter>
        <SidebarSection>
          <SidebarItem href="#">
            <Avatar
              src="https://github.com/shadcn.png"
              className="size-6"
              alt="User"
            />
            <SidebarLabel>@johndoe</SidebarLabel>
          </SidebarItem>
        </SidebarSection>
      </SidebarFooter>
    </Sidebar>
  )
}

function StatsCard({ title, value, description, trend }: {
  title: string
  value: string
  description: string
  trend?: 'up' | 'down' | 'neutral'
}) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <Text className="text-xs font-medium uppercase tracking-wide">{title}</Text>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-zinc-900 dark:text-white">{value}</span>
        {trend && (
          <span className={`text-sm ${
            trend === 'up' ? 'text-green-600' :
            trend === 'down' ? 'text-red-600' : 'text-zinc-500'
          }`}>
            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
          </span>
        )}
      </div>
      <Text className="mt-1">{description}</Text>
    </div>
  )
}

export const Default: StoryObj = {
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([])

    const bulkActions = createDefaultBulkActions({
      onMarkTriaged: (ids) => setSelectedIds([]),
      onAddToTheme: () => {},
      onArchive: (ids) => setSelectedIds([]),
    })

    return (
      <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
        <DashboardSidebar />

        <main className="flex-1 overflow-auto">
          <div className="mx-auto max-w-6xl p-6">
            {/* Page header */}
            <div className="mb-8">
              <Heading level={1}>Dashboard</Heading>
              <Text className="mt-1">Last synced 2 minutes ago</Text>
            </div>

            {/* Stats grid */}
            <div className="mb-8 grid gap-4 md:grid-cols-4">
              <StatsCard
                title="Triage Queue"
                value="12"
                description="issues need attention"
                trend="down"
              />
              <StatsCard
                title="Response Time"
                value="18h"
                description="avg first response"
                trend="up"
              />
              <StatsCard
                title="Resolution Rate"
                value="87%"
                description="closed within 7 days"
                trend="up"
              />
              <StatsCard
                title="Active Themes"
                value="6"
                description="issue clusters identified"
              />
            </div>

            {/* Two column layout */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Triage Queue */}
              <div>
                <TriageQueue
                  title="Needs Triage"
                  totalCount={12}
                  issues={sampleIssues}
                  selectedIds={selectedIds}
                  onSelectionChange={setSelectedIds}
                  onIssueClick={() => {}}
                  onShowAll={() => {}}
                  bulkActions={bulkActions}
                />
              </div>

              {/* Themes and Goals */}
              <div className="space-y-6">
                <div>
                  <Subheading level={2} className="mb-4">Active Themes</Subheading>
                  <div className="space-y-3">
                    <ThemeCard
                      name="Performance Issues"
                      issueCount={8}
                      trend="growing"
                      confidence={92}
                      keywords={['slow', 'timeout', 'memory']}
                      onClick={() => {}}
                    />
                    <ThemeCard
                      name="Windows Support"
                      issueCount={5}
                      trend="stable"
                      confidence={85}
                      keywords={['windows', 'path', 'backslash']}
                      onClick={() => {}}
                    />
                  </div>
                </div>

                <div>
                  <Subheading level={2} className="mb-4">Roadmap Progress</Subheading>
                  <div className="space-y-3">
                    <GoalCard
                      title="v2.0 Release"
                      status="in_progress"
                      progress={65}
                      linkedIssueCount={12}
                      targetRelease="Q1 2025"
                      onClick={() => {}}
                    />
                    <GoalCard
                      title="Improve Windows Support"
                      status="in_progress"
                      progress={40}
                      linkedIssueCount={5}
                      blockerMessage="Waiting on upstream fix"
                      onClick={() => {}}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  },
}

export const MobileView: StoryObj = {
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
  },
  render: () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([])

    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        {/* Mobile header */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900">
          <span className="text-lg font-bold text-blue-600">sxtnt</span>
          <Avatar
            src="https://github.com/shadcn.png"
            className="size-8"
            alt="User"
          />
        </header>

        <main className="p-4">
          <Heading level={1} className="mb-4">Dashboard</Heading>

          {/* Stats (2x2 on mobile) */}
          <div className="mb-6 grid grid-cols-2 gap-3">
            <StatsCard
              title="Queue"
              value="12"
              description="to triage"
            />
            <StatsCard
              title="Response"
              value="18h"
              description="avg time"
            />
          </div>

          {/* Triage Queue */}
          <div className="mb-6">
            <TriageQueue
              title="Needs Triage"
              totalCount={12}
              issues={sampleIssues.slice(0, 2)}
              selectedIds={selectedIds}
              onSelectionChange={setSelectedIds}
              onIssueClick={() => {}}
              onShowAll={() => {}}
            />
          </div>

          {/* Themes */}
          <div>
            <Subheading level={2} className="mb-3">Active Themes</Subheading>
            <div className="space-y-3">
              <ThemeCard
                name="Performance Issues"
                issueCount={8}
                trend="growing"
                confidence={92}
                onClick={() => {}}
              />
            </div>
          </div>
        </main>
      </div>
    )
  },
}

export const EmptyState: StoryObj = {
  render: () => (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      <DashboardSidebar />

      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-6xl p-6">
          <div className="mb-8">
            <Heading level={1}>Dashboard</Heading>
            <Text className="mt-1">Last synced just now</Text>
          </div>

          {/* Stats grid */}
          <div className="mb-8 grid gap-4 md:grid-cols-4">
            <StatsCard
              title="Triage Queue"
              value="0"
              description="all caught up!"
            />
            <StatsCard
              title="Response Time"
              value="4h"
              description="avg first response"
              trend="up"
            />
            <StatsCard
              title="Resolution Rate"
              value="94%"
              description="closed within 7 days"
              trend="up"
            />
            <StatsCard
              title="Active Themes"
              value="2"
              description="issue clusters"
            />
          </div>

          {/* Empty state */}
          <div className="rounded-lg border border-zinc-200 bg-white p-12 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/10">
              <span className="text-2xl">🎉</span>
            </div>
            <Subheading level={2}>All caught up!</Subheading>
            <Text className="mx-auto mt-2 max-w-md">
              Your triage queue is empty. New issues will appear here when they need your attention.
            </Text>
          </div>
        </div>
      </main>
    </div>
  ),
}
