// Molecules - Composed UI components

// Re-export Catalyst composed components from atoms
export {
  Alert,
  AlertTitle,
  AlertDescription,
  AlertBody,
  AlertActions,
} from "@/src/components/atoms";

export {
  Combobox,
  ComboboxLabel,
  ComboboxDescription,
  ComboboxOption,
} from "@/src/components/atoms";

export {
  DescriptionList,
  DescriptionTerm,
  DescriptionDetails,
} from "@/src/components/atoms";

export {
  Dialog,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogActions,
} from "@/src/components/atoms";

export {
  Dropdown,
  DropdownButton,
  DropdownMenu,
  DropdownItem,
  DropdownHeader,
  DropdownSection,
  DropdownHeading,
  DropdownDivider,
  DropdownLabel,
  DropdownDescription,
  DropdownShortcut,
} from "@/src/components/atoms";

export {
  Listbox,
  ListboxLabel,
  ListboxDescription,
  ListboxOption,
} from "@/src/components/atoms";

export {
  Pagination,
  PaginationPrevious,
  PaginationNext,
  PaginationList,
  PaginationPage,
  PaginationGap,
} from "@/src/components/atoms";

export {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from "@/src/components/atoms";

// sxtnt card components
export { IssueCard, type IssueCardProps, type IssueType } from "./issue-card";
export { ThemeCard, type ThemeCardProps } from "./theme-card";
export { GoalCard, type GoalCardProps, type GoalStatus } from "./goal-card";
export {
  LivingSummary,
  type LivingSummaryProps,
  type KeyDecision,
} from "./living-summary";

// Breadcrumb navigation
export { Breadcrumb, type BreadcrumbItem, type BreadcrumbProps } from "./breadcrumb";

// Toast notifications
export {
  ToastNotification,
  ToastProvider,
  ToastContainer,
  useToast,
  type Toast,
  type ToastProps,
  type ToastVariant,
} from "./toast";

// Health indicators
export {
  HealthIndicator,
  HealthIndicatorPanel,
  HealthIndicatorSkeleton,
  HealthIndicatorPanelSkeleton,
  type HealthIndicatorProps,
  type HealthIndicatorPanelProps,
  type HealthIndicatorSkeletonProps,
  type HealthTrend,
  type TrendSentiment,
} from "./health-indicator";

// Activity items
export {
  ActivityItem,
  ActivityFeed,
  ActivityItemSkeleton,
  ActivityFeedSkeleton,
  type ActivityItemProps,
  type ActivityFeedProps,
  type ActivityType,
} from "./activity-item";

// Tab bar
export {
  TabBar,
  TabBarSkeleton,
  type TabBarProps,
  type TabItem,
} from "./tab-bar";

// Form field
export {
  FormField,
  FormFieldInput,
  FormFieldTextarea,
  FormFieldSelect,
  FormFieldSkeleton,
  type FormFieldProps,
  type FormFieldInputProps,
  type FormFieldTextareaProps,
  type FormFieldSelectProps,
  type FormFieldSkeletonProps,
  type FormFieldInputType,
} from "./form-field";

// Modal composer
export {
  ModalComposer,
  ConfirmModal,
  FormModal,
  SelectionModal,
  ModalProvider,
  useModal,
  ModalComposerSkeleton,
  type ModalComposerProps,
  type ConfirmModalProps,
  type FormModalProps,
  type SelectionModalProps,
} from "./modal-composer";

// User menu dropdown
export {
  UserMenuDropdown,
  UserMenuDropdownSkeleton,
  type UserMenuDropdownProps,
  type UserMenuUser,
  type UserMenuCallbacks,
  type UserMenuLinks,
} from "./user-menu-dropdown";

// Repository selector
export {
  RepositorySelector,
  RepositorySelectorSkeleton,
  type RepositorySelectorProps,
  type RepositorySelectorRepository,
} from "./repository-selector";

// Help menu
export {
  HelpMenu,
  HelpMenuSkeleton,
  type HelpMenuProps,
  type HelpMenuItem,
  type HelpMenuCallbacks,
  type HelpMenuLinks,
  type HelpMenuSkeletonProps,
} from "./help-menu";
