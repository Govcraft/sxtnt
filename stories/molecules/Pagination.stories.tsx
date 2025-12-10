import type { Meta, StoryObj } from '@storybook/react'
import {
  Pagination,
  PaginationPrevious,
  PaginationNext,
  PaginationList,
  PaginationPage,
  PaginationGap,
} from '@/src/components/molecules'

const meta: Meta<typeof Pagination> = {
  title: 'Molecules/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
Pagination component for navigating through pages of content. Includes
previous/next buttons, page numbers, and gap indicators.

Features:
- Previous/Next navigation
- Page number buttons
- Gap indicators for large ranges
- Disabled states for boundaries
- Accessible keyboard navigation
        `,
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Pagination>

export const Default: Story = {
  render: () => (
    <Pagination>
      <PaginationPrevious href="#" />
      <PaginationList>
        <PaginationPage href="#" current>1</PaginationPage>
        <PaginationPage href="#">2</PaginationPage>
        <PaginationPage href="#">3</PaginationPage>
        <PaginationPage href="#">4</PaginationPage>
        <PaginationPage href="#">5</PaginationPage>
      </PaginationList>
      <PaginationNext href="#" />
    </Pagination>
  ),
}

export const MiddlePage: Story = {
  name: 'Middle Page Selected',
  render: () => (
    <Pagination>
      <PaginationPrevious href="#" />
      <PaginationList>
        <PaginationPage href="#">1</PaginationPage>
        <PaginationPage href="#">2</PaginationPage>
        <PaginationPage href="#" current>3</PaginationPage>
        <PaginationPage href="#">4</PaginationPage>
        <PaginationPage href="#">5</PaginationPage>
      </PaginationList>
      <PaginationNext href="#" />
    </Pagination>
  ),
}

export const WithGaps: Story = {
  render: () => (
    <Pagination>
      <PaginationPrevious href="#" />
      <PaginationList>
        <PaginationPage href="#">1</PaginationPage>
        <PaginationGap />
        <PaginationPage href="#">4</PaginationPage>
        <PaginationPage href="#" current>5</PaginationPage>
        <PaginationPage href="#">6</PaginationPage>
        <PaginationGap />
        <PaginationPage href="#">20</PaginationPage>
      </PaginationList>
      <PaginationNext href="#" />
    </Pagination>
  ),
}

export const FirstPage: Story = {
  name: 'First Page (Previous Disabled)',
  render: () => (
    <Pagination>
      <PaginationPrevious />
      <PaginationList>
        <PaginationPage href="#" current>1</PaginationPage>
        <PaginationPage href="#">2</PaginationPage>
        <PaginationPage href="#">3</PaginationPage>
        <PaginationGap />
        <PaginationPage href="#">10</PaginationPage>
      </PaginationList>
      <PaginationNext href="#" />
    </Pagination>
  ),
}

export const LastPage: Story = {
  name: 'Last Page (Next Disabled)',
  render: () => (
    <Pagination>
      <PaginationPrevious href="#" />
      <PaginationList>
        <PaginationPage href="#">1</PaginationPage>
        <PaginationGap />
        <PaginationPage href="#">8</PaginationPage>
        <PaginationPage href="#">9</PaginationPage>
        <PaginationPage href="#" current>10</PaginationPage>
      </PaginationList>
      <PaginationNext />
    </Pagination>
  ),
}

export const FewPages: Story = {
  name: 'Few Pages',
  render: () => (
    <Pagination>
      <PaginationPrevious href="#" />
      <PaginationList>
        <PaginationPage href="#" current>1</PaginationPage>
        <PaginationPage href="#">2</PaginationPage>
        <PaginationPage href="#">3</PaginationPage>
      </PaginationList>
      <PaginationNext href="#" />
    </Pagination>
  ),
}

export const SinglePage: Story = {
  render: () => (
    <Pagination>
      <PaginationPrevious />
      <PaginationList>
        <PaginationPage href="#" current>1</PaginationPage>
      </PaginationList>
      <PaginationNext />
    </Pagination>
  ),
}

export const IssueListPagination: Story = {
  name: 'sxtnt: Issue List Pagination',
  render: () => (
    <div className="w-full max-w-2xl">
      <div className="mb-4 text-sm text-zinc-500">
        Showing 1-20 of 234 issues
      </div>
      <Pagination>
        <PaginationPrevious />
        <PaginationList>
          <PaginationPage href="#" current>1</PaginationPage>
          <PaginationPage href="#">2</PaginationPage>
          <PaginationPage href="#">3</PaginationPage>
          <PaginationPage href="#">4</PaginationPage>
          <PaginationPage href="#">5</PaginationPage>
          <PaginationGap />
          <PaginationPage href="#">12</PaginationPage>
        </PaginationList>
        <PaginationNext href="#" />
      </Pagination>
    </div>
  ),
}

export const TriageQueuePagination: Story = {
  name: 'sxtnt: Triage Queue Pagination',
  render: () => (
    <div className="w-full max-w-xl">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-zinc-500">
          Page 3 of 5 (45 issues need triage)
        </span>
      </div>
      <Pagination>
        <PaginationPrevious href="#">Previous</PaginationPrevious>
        <PaginationList>
          <PaginationPage href="#">1</PaginationPage>
          <PaginationPage href="#">2</PaginationPage>
          <PaginationPage href="#" current>3</PaginationPage>
          <PaginationPage href="#">4</PaginationPage>
          <PaginationPage href="#">5</PaginationPage>
        </PaginationList>
        <PaginationNext href="#">Next</PaginationNext>
      </Pagination>
    </div>
  ),
}

export const ThemeIssuesPagination: Story = {
  name: 'sxtnt: Theme Issues Pagination',
  render: () => (
    <div className="w-full max-w-md">
      <div className="mb-3 text-sm font-medium text-zinc-900 dark:text-white">
        Performance Issues Theme
      </div>
      <div className="mb-4 text-sm text-zinc-500">
        Showing issues 11-20 of 47
      </div>
      <Pagination>
        <PaginationPrevious href="#" />
        <PaginationList>
          <PaginationPage href="#">1</PaginationPage>
          <PaginationPage href="#" current>2</PaginationPage>
          <PaginationPage href="#">3</PaginationPage>
          <PaginationPage href="#">4</PaginationPage>
          <PaginationPage href="#">5</PaginationPage>
        </PaginationList>
        <PaginationNext href="#" />
      </Pagination>
    </div>
  ),
}
