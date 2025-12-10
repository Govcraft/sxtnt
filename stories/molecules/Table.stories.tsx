import type { Meta, StoryObj } from '@storybook/react'
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from '@/src/components/molecules'
import { Badge } from '@/src/components/atoms/badge'
import { Avatar } from '@/src/components/atoms/avatar'
import { Skeleton, SkeletonTableRow } from '@/src/components/atoms/skeleton'

const meta: Meta<typeof Table> = {
  title: 'Molecules/Table',
  component: Table,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Data table component with multiple layout options. Supports grid lines,
striped rows, dense mode, and clickable rows with links.

Features:
- Grid and striped modes
- Dense layout option
- Bleed mode for full-width
- Clickable rows with links
- Responsive horizontal scroll
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Table>

export const Default: Story = {
  render: () => (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader>Name</TableHeader>
          <TableHeader>Email</TableHeader>
          <TableHeader>Role</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>John Doe</TableCell>
          <TableCell>john@example.com</TableCell>
          <TableCell>Admin</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Jane Smith</TableCell>
          <TableCell>jane@example.com</TableCell>
          <TableCell>Editor</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Bob Johnson</TableCell>
          <TableCell>bob@example.com</TableCell>
          <TableCell>Viewer</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const Striped: Story = {
  render: () => (
    <Table striped>
      <TableHead>
        <TableRow>
          <TableHeader>ID</TableHeader>
          <TableHeader>Product</TableHeader>
          <TableHeader>Price</TableHeader>
          <TableHeader>Stock</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>001</TableCell>
          <TableCell>Widget A</TableCell>
          <TableCell>$19.99</TableCell>
          <TableCell>150</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>002</TableCell>
          <TableCell>Widget B</TableCell>
          <TableCell>$29.99</TableCell>
          <TableCell>85</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>003</TableCell>
          <TableCell>Widget C</TableCell>
          <TableCell>$39.99</TableCell>
          <TableCell>42</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>004</TableCell>
          <TableCell>Widget D</TableCell>
          <TableCell>$49.99</TableCell>
          <TableCell>200</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const WithGrid: Story = {
  name: 'With Grid Lines',
  render: () => (
    <Table grid>
      <TableHead>
        <TableRow>
          <TableHeader>Mon</TableHeader>
          <TableHeader>Tue</TableHeader>
          <TableHeader>Wed</TableHeader>
          <TableHeader>Thu</TableHeader>
          <TableHeader>Fri</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>9am</TableCell>
          <TableCell>10am</TableCell>
          <TableCell>9am</TableCell>
          <TableCell>11am</TableCell>
          <TableCell>10am</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>5pm</TableCell>
          <TableCell>6pm</TableCell>
          <TableCell>5pm</TableCell>
          <TableCell>4pm</TableCell>
          <TableCell>3pm</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const Dense: Story = {
  render: () => (
    <Table dense>
      <TableHead>
        <TableRow>
          <TableHeader>File</TableHeader>
          <TableHeader>Size</TableHeader>
          <TableHeader>Modified</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {[
          { name: 'document.pdf', size: '2.4 MB', modified: '2 hours ago' },
          { name: 'image.png', size: '1.2 MB', modified: '1 day ago' },
          { name: 'data.csv', size: '45 KB', modified: '3 days ago' },
          { name: 'presentation.pptx', size: '8.7 MB', modified: '1 week ago' },
          { name: 'notes.txt', size: '12 KB', modified: '2 weeks ago' },
        ].map((file) => (
          <TableRow key={file.name}>
            <TableCell>{file.name}</TableCell>
            <TableCell>{file.size}</TableCell>
            <TableCell>{file.modified}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

export const ClickableRows: Story = {
  name: 'Clickable Rows',
  render: () => (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader>Issue</TableHeader>
          <TableHeader>Status</TableHeader>
          <TableHeader>Priority</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow href="#issue-1" title="View issue #1">
          <TableCell>Fix login bug</TableCell>
          <TableCell><Badge color="green">Open</Badge></TableCell>
          <TableCell><Badge color="red">High</Badge></TableCell>
        </TableRow>
        <TableRow href="#issue-2" title="View issue #2">
          <TableCell>Add dark mode</TableCell>
          <TableCell><Badge color="blue">In Progress</Badge></TableCell>
          <TableCell><Badge color="amber">Medium</Badge></TableCell>
        </TableRow>
        <TableRow href="#issue-3" title="View issue #3">
          <TableCell>Update docs</TableCell>
          <TableCell><Badge>Backlog</Badge></TableCell>
          <TableCell><Badge color="green">Low</Badge></TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

export const IssueList: Story = {
  name: 'sxtnt: Issue List',
  render: () => {
    const issues = [
      { id: 234, title: 'Application becomes slow with large datasets', type: 'bug', demand: 'high', reporter: 'johndoe', time: '2d ago' },
      { id: 231, title: 'Windows: Path separator causes import failures', type: 'bug', demand: 'high', reporter: 'windowsdev', time: '3d ago' },
      { id: 228, title: 'Add export to CSV functionality', type: 'feature', demand: 'medium', reporter: 'analyst', time: '4d ago' },
      { id: 225, title: 'Improve error messages for validation', type: 'enhancement', demand: 'low', reporter: 'uxdesigner', time: '5d ago' },
    ]

    const demandColors = {
      high: 'red',
      medium: 'amber',
      low: 'green',
    } as const

    const typeColors = {
      bug: 'red',
      feature: 'violet',
      enhancement: 'blue',
    } as const

    return (
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>#</TableHeader>
            <TableHeader>Title</TableHeader>
            <TableHeader>Type</TableHeader>
            <TableHeader>Demand</TableHeader>
            <TableHeader>Reporter</TableHeader>
            <TableHeader>Time</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {issues.map((issue) => (
            <TableRow key={issue.id} href={`#issue-${issue.id}`} title={`View issue #${issue.id}`}>
              <TableCell className="font-mono text-zinc-500">#{issue.id}</TableCell>
              <TableCell className="font-medium">{issue.title}</TableCell>
              <TableCell>
                <Badge color={typeColors[issue.type as keyof typeof typeColors]}>{issue.type}</Badge>
              </TableCell>
              <TableCell>
                <Badge color={demandColors[issue.demand as keyof typeof demandColors]}>{issue.demand}</Badge>
              </TableCell>
              <TableCell className="text-zinc-500">@{issue.reporter}</TableCell>
              <TableCell className="text-zinc-500">{issue.time}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  },
}

export const ThemeIssueList: Story = {
  name: 'sxtnt: Theme Issue List',
  render: () => {
    const issues = [
      { id: 234, title: 'Timeout with 10k+ rows', reactions: 47, comments: 12, confidence: 95 },
      { id: 231, title: 'Memory leak on data refresh', reactions: 23, comments: 8, confidence: 87 },
      { id: 228, title: 'Slow initial load time', reactions: 15, comments: 5, confidence: 72 },
    ]

    return (
      <div className="w-full max-w-2xl">
        <h3 className="mb-3 text-sm font-medium text-zinc-900 dark:text-white">
          Performance Theme - 3 Issues
        </h3>
        <Table dense striped>
          <TableHead>
            <TableRow>
              <TableHeader>Issue</TableHeader>
              <TableHeader className="text-right">Reactions</TableHeader>
              <TableHeader className="text-right">Comments</TableHeader>
              <TableHeader className="text-right">Match %</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {issues.map((issue) => (
              <TableRow key={issue.id} href={`#issue-${issue.id}`}>
                <TableCell>
                  <span className="font-mono text-zinc-500">#{issue.id}</span>{' '}
                  {issue.title}
                </TableCell>
                <TableCell className="text-right">{issue.reactions}</TableCell>
                <TableCell className="text-right">{issue.comments}</TableCell>
                <TableCell className="text-right">
                  <span className={issue.confidence > 80 ? 'text-green-600' : 'text-amber-600'}>
                    {issue.confidence}%
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  },
}

export const ContributorStats: Story = {
  name: 'sxtnt: Contributor Stats',
  render: () => {
    const contributors = [
      { name: 'Alice Chen', avatar: 'https://i.pravatar.cc/40?img=1', issues: 24, prs: 18, commits: 156 },
      { name: 'Bob Smith', avatar: 'https://i.pravatar.cc/40?img=2', issues: 18, prs: 12, commits: 89 },
      { name: 'Carol Jones', avatar: 'https://i.pravatar.cc/40?img=3', issues: 15, prs: 22, commits: 203 },
      { name: 'David Lee', avatar: 'https://i.pravatar.cc/40?img=4', issues: 9, prs: 7, commits: 45 },
    ]

    return (
      <Table>
        <TableHead>
          <TableRow>
            <TableHeader>Contributor</TableHeader>
            <TableHeader className="text-right">Issues</TableHeader>
            <TableHeader className="text-right">PRs</TableHeader>
            <TableHeader className="text-right">Commits</TableHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {contributors.map((c) => (
            <TableRow key={c.name}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar src={c.avatar} className="size-8" alt={c.name} />
                  <span className="font-medium">{c.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-right">{c.issues}</TableCell>
              <TableCell className="text-right">{c.prs}</TableCell>
              <TableCell className="text-right">{c.commits}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  },
}

// ============================================================================
// Loading States
// ============================================================================

/**
 * Table loading state using SkeletonTableRow component.
 * Use this when fetching table data from the API.
 */
export const Loading: Story = {
  render: () => (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader>Name</TableHeader>
          <TableHeader>Email</TableHeader>
          <TableHeader>Role</TableHeader>
          <TableHeader>Status</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        <SkeletonTableRow columns={4} />
        <SkeletonTableRow columns={4} />
        <SkeletonTableRow columns={4} />
        <SkeletonTableRow columns={4} />
        <SkeletonTableRow columns={4} />
      </TableBody>
    </Table>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Table loading state using the pre-composed SkeletonTableRow component.',
      },
    },
  },
}

export const LoadingWithAvatars: Story = {
  name: 'Loading: With Avatars',
  render: () => (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader>Contributor</TableHeader>
          <TableHeader className="text-right">Issues</TableHeader>
          <TableHeader className="text-right">PRs</TableHeader>
          <TableHeader className="text-right">Commits</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {[1, 2, 3, 4].map((i) => (
          <TableRow key={i}>
            <TableCell>
              <div className="flex items-center gap-3">
                <Skeleton variant="circular" width={32} height={32} />
                <Skeleton variant="text" width={120} height={14} />
              </div>
            </TableCell>
            <TableCell className="text-right">
              <Skeleton variant="text" width={30} height={14} />
            </TableCell>
            <TableCell className="text-right">
              <Skeleton variant="text" width={30} height={14} />
            </TableCell>
            <TableCell className="text-right">
              <Skeleton variant="text" width={40} height={14} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Custom table skeleton with avatar placeholders for contributor-style tables.',
      },
    },
  },
}

export const LoadingIssueList: Story = {
  name: 'Loading: Issue List',
  render: () => (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeader>#</TableHeader>
          <TableHeader>Title</TableHeader>
          <TableHeader>Type</TableHeader>
          <TableHeader>Demand</TableHeader>
          <TableHeader>Reporter</TableHeader>
          <TableHeader>Time</TableHeader>
        </TableRow>
      </TableHead>
      <TableBody>
        {[1, 2, 3, 4, 5].map((i) => (
          <TableRow key={i}>
            <TableCell>
              <Skeleton variant="text" width={40} height={14} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" width="80%" height={14} />
            </TableCell>
            <TableCell>
              <Skeleton variant="rounded" width={50} height={20} />
            </TableCell>
            <TableCell>
              <Skeleton variant="rounded" width={50} height={20} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" width={70} height={14} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" width={50} height={14} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Skeleton matching the Issue List table structure with badges.',
      },
    },
  },
}
