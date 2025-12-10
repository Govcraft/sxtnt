import type { Meta, StoryObj } from '@storybook/react'
import { HomeIcon, InboxIcon, RectangleStackIcon, FlagIcon, SparklesIcon, ArrowLeftIcon, ArrowTopRightOnSquareIcon, CodeBracketIcon } from '@heroicons/react/20/solid'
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
import { LivingSummary, type KeyDecision } from '@/src/components/molecules/living-summary'
import { IssueCard } from '@/src/components/molecules/issue-card'
import { Avatar } from '@/src/components/atoms/avatar'
import { Button } from '@/src/components/atoms/button'
import { Badge } from '@/src/components/atoms/badge'
import { Heading, Subheading } from '@/src/components/atoms/heading'
import { Text } from '@/src/components/atoms/text'
import { Divider } from '@/src/components/atoms/divider'
import { DemandBadge } from '@/src/components/atoms/demand-badge'
import { TrendBadge } from '@/src/components/atoms/trend-badge'

const meta: Meta = {
  title: 'Organisms/IssueDetailPage',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Issue Detail Page Composition

Demonstrates the issue detail view using sxtnt's atomic components:
- Living Summary panel (molecule)
- Issue metadata using atoms
- Related issues section
- Theme membership
- Demand signal indicators

This view helps maintainers understand the full context of an issue.
        `,
      },
    },
  },
}

export default meta

function IssueDetailSidebar() {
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
          <SidebarItem href="#">
            <HomeIcon className="size-5" data-slot="icon" />
            <SidebarLabel>Dashboard</SidebarLabel>
          </SidebarItem>
          <SidebarItem href="#" current>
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

const keyDecisions: KeyDecision[] = [
  { text: 'Agreed to implement batch processing', commentNumber: 12, commentUrl: '#' },
  { text: 'Will use worker threads for parallel processing', commentNumber: 18, commentUrl: '#' },
  { text: 'Target 50% performance improvement for initial release', commentNumber: 23, commentUrl: '#' },
]

export const Default: StoryObj = {
  render: () => (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      <IssueDetailSidebar />

      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-4xl p-6">
          {/* Breadcrumb / Back */}
          <div className="mb-6">
            <Button plain className="gap-2 px-0">
              <ArrowLeftIcon className="size-4" />
              Back to Triage Queue
            </Button>
          </div>

          {/* Issue Header */}
          <div className="mb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono">#234</span>
                  <span>•</span>
                  <span>Bug</span>
                  <span>•</span>
                  <span>Opened 2 days ago</span>
                </div>
                <Heading level={1} className="mt-2">
                  Application becomes slow with large datasets
                </Heading>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <DemandBadge level="high" />
                <Button outline href="https://github.com">
                  <ArrowTopRightOnSquareIcon className="size-4" data-slot="icon" />
                  View on GitHub
                </Button>
              </div>
            </div>
          </div>

          {/* Living Summary */}
          <div className="mb-6">
            <LivingSummary
              currentState="Users report significant performance degradation when working with datasets exceeding 10,000 rows. The issue was first reported 2 days ago and has been confirmed by 3 independent users across different environments. The root cause appears to be inefficient memory management during data processing operations."
              blockers={[
                'Waiting on profiling results from @performanceTeam',
                'Need to benchmark against v1.x baseline',
              ]}
              keyDecisions={keyDecisions}
              relatedIssues={[189, 203, 156]}
              lastUpdated="2h ago"
              updateTrigger="new_comment"
              confidence={87}
              showEdit
              onEdit={() => {}}
              onRelatedIssueClick={() => {}}
            />
          </div>

          {/* Two column layout */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Metadata panel */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
                <Subheading level={2} className="mb-4">Engagement</Subheading>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Text className="text-xs uppercase">Reactions</Text>
                    <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">47</p>
                  </div>
                  <div>
                    <Text className="text-xs uppercase">Comments</Text>
                    <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">12</p>
                  </div>
                  <div>
                    <Text className="text-xs uppercase">Watchers</Text>
                    <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">8</p>
                  </div>
                </div>
              </div>

              {/* Timeline / Activity */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
                <Subheading level={2} className="mb-4">Recent Activity</Subheading>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <Avatar
                      src="https://github.com/octocat.png"
                      className="size-8 shrink-0"
                      alt="octocat"
                    />
                    <div>
                      <p className="text-sm">
                        <span className="font-medium text-zinc-900 dark:text-white">@octocat</span>
                        <span className="text-zinc-500"> commented</span>
                        <span className="text-zinc-400"> • 1h ago</span>
                      </p>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        I can confirm this issue on my machine as well. Here are my profiling results...
                      </p>
                    </div>
                  </div>
                  <Divider soft />
                  <div className="flex gap-3">
                    <Avatar
                      src="https://github.com/shadcn.png"
                      className="size-8 shrink-0"
                      alt="maintainer"
                    />
                    <div>
                      <p className="text-sm">
                        <span className="font-medium text-zinc-900 dark:text-white">@maintainer</span>
                        <span className="text-zinc-500"> added label </span>
                        <Badge color="red">bug</Badge>
                        <span className="text-zinc-400"> • 2h ago</span>
                      </p>
                    </div>
                  </div>
                  <Divider soft />
                  <div className="flex gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center">
                      <CodeBracketIcon className="size-4 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm">
                        <span className="font-medium text-zinc-900 dark:text-white">PR #456</span>
                        <span className="text-zinc-500"> linked: "Fix performance regression"</span>
                        <span className="text-zinc-400"> • 4h ago</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar content */}
            <div className="space-y-6">
              {/* Theme membership */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
                <Subheading level={2} className="mb-3">Theme</Subheading>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RectangleStackIcon className="size-4 text-violet-500" />
                    <span className="font-medium text-zinc-900 dark:text-white">Performance Issues</span>
                  </div>
                  <TrendBadge trend="growing" />
                </div>
                <Text className="mt-2">8 issues in this cluster</Text>
              </div>

              {/* Roadmap membership */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
                <Subheading level={2} className="mb-3">Roadmap</Subheading>
                <div className="flex items-center gap-2">
                  <FlagIcon className="size-4 text-blue-500" />
                  <span className="font-medium text-zinc-900 dark:text-white">v2.0 Release</span>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-zinc-500">
                    <span>Progress</span>
                    <span>65%</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                    <div className="h-full w-[65%] rounded-full bg-blue-500" />
                  </div>
                </div>
              </div>

              {/* Related Issues */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
                <Subheading level={2} className="mb-3">Related Issues</Subheading>
                <div className="space-y-2">
                  <button className="flex w-full items-center justify-between rounded p-2 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800">
                    <span className="text-sm">
                      <span className="font-mono text-zinc-500">#189</span>{' '}
                      <span className="text-zinc-900 dark:text-white">Memory leak in data processing</span>
                    </span>
                    <DemandBadge level="high" />
                  </button>
                  <button className="flex w-full items-center justify-between rounded p-2 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800">
                    <span className="text-sm">
                      <span className="font-mono text-zinc-500">#203</span>{' '}
                      <span className="text-zinc-900 dark:text-white">Add pagination for large datasets</span>
                    </span>
                    <DemandBadge level="medium" />
                  </button>
                  <button className="flex w-full items-center justify-between rounded p-2 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800">
                    <span className="text-sm">
                      <span className="font-mono text-zinc-500">#156</span>{' '}
                      <span className="text-zinc-900 dark:text-white">Optimize query performance</span>
                    </span>
                    <DemandBadge level="low" />
                  </button>
                </div>
              </div>

              {/* Reporter */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
                <Subheading level={2} className="mb-3">Reporter</Subheading>
                <div className="flex items-center gap-3">
                  <Avatar
                    src="https://github.com/johndoe.png"
                    className="size-10"
                    alt="johndoe"
                  />
                  <div>
                    <p className="font-medium text-zinc-900 dark:text-white">@johndoe</p>
                    <Text className="text-xs">12 issues reported</Text>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  ),
}

export const QuestionIssue: StoryObj = {
  name: 'Question Issue Type',
  render: () => (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      <IssueDetailSidebar />

      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-4xl p-6">
          <div className="mb-6">
            <Button plain className="gap-2 px-0">
              <ArrowLeftIcon className="size-4" />
              Back to Triage Queue
            </Button>
          </div>

          <div className="mb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono">#789</span>
                  <span>•</span>
                  <span>Question</span>
                  <span>•</span>
                  <span>Opened 3 hours ago</span>
                </div>
                <Heading level={1} className="mt-2">
                  How to configure custom authentication?
                </Heading>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <DemandBadge level="low" />
              </div>
            </div>
          </div>

          <LivingSummary
            currentState="User is asking about implementing custom authentication flows. They want to integrate with their existing OAuth2 provider. The documentation covers basic auth but not advanced OAuth scenarios."
            keyDecisions={[
              { text: 'Recommended checking the auth plugins section', commentNumber: 1 },
            ]}
            lastUpdated="just now"
            confidence={72}
          />
        </div>
      </main>
    </div>
  ),
}

export const FeatureRequest: StoryObj = {
  name: 'Feature Request',
  render: () => (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950">
      <IssueDetailSidebar />

      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-4xl p-6">
          <div className="mb-6">
            <Button plain className="gap-2 px-0">
              <ArrowLeftIcon className="size-4" />
              Back to Triage Queue
            </Button>
          </div>

          <div className="mb-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                  <span className="font-mono">#456</span>
                  <span>•</span>
                  <span>Feature Request</span>
                  <span>•</span>
                  <span>Opened 1 week ago</span>
                </div>
                <Heading level={1} className="mt-2">
                  Add dark mode support
                </Heading>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <DemandBadge level="medium" />
              </div>
            </div>
          </div>

          <LivingSummary
            currentState="Popular feature request for dark mode support. Multiple users have expressed interest, with 128 reactions. The team has discussed implementing this using CSS custom properties for easy theming."
            keyDecisions={[
              { text: 'Will use CSS custom properties approach', commentNumber: 5 },
              { text: 'Target implementation in v2.1', commentNumber: 12 },
            ]}
            relatedIssues={[402, 398]}
            lastUpdated="3d ago"
            confidence={94}
          />

          <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/10">
            <div className="flex items-center gap-2">
              <FlagIcon className="size-4 text-amber-600" />
              <span className="font-medium text-amber-700 dark:text-amber-400">Planned for v2.1</span>
            </div>
            <Text className="mt-1 text-amber-700 dark:text-amber-400">
              This feature has been accepted and is scheduled for the v2.1 release.
            </Text>
          </div>
        </div>
      </main>
    </div>
  ),
}
