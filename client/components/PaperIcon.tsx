import {
  ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon,
  BookmarkIcon, CameraIcon, CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronUpIcon,
  CircleAlertIcon, CircleHelpIcon, Clock3Icon, EyeIcon, EyeOffIcon, LayoutGridIcon,
  ListChecksIcon, LockKeyholeIcon, MailIcon, MicIcon, MoonIcon, PlayIcon, PlusIcon,
  RotateCcwIcon, SearchIcon, SunIcon, TriangleAlertIcon, TurtleIcon, Undo2Icon,
  UserPlusIcon, UserRoundIcon, Volume2Icon, XIcon,
} from "lucide-react";

const icons = {
  "arrow-down": ArrowDownIcon,
  "arrow-left": ArrowLeftIcon,
  "arrow-right": ArrowRightIcon,
  "arrow-up-right": ArrowUpRightIcon,
  bookmark: BookmarkIcon,
  camera: CameraIcon,
  check: CheckIcon,
  "chevron-down": ChevronDownIcon,
  "chevron-left": ChevronLeftIcon,
  "chevron-up": ChevronUpIcon,
  close: XIcon,
  clock: Clock3Icon,
  error: CircleAlertIcon,
  eye: EyeIcon,
  "eye-off": EyeOffIcon,
  grid: LayoutGridIcon,
  help: CircleHelpIcon,
  checklist: ListChecksIcon,
  lock: LockKeyholeIcon,
  mail: MailIcon,
  microphone: MicIcon,
  moon: MoonIcon,
  play: PlayIcon,
  plus: PlusIcon,
  restart: RotateCcwIcon,
  search: SearchIcon,
  sun: SunIcon,
  warning: TriangleAlertIcon,
  turtle: TurtleIcon,
  undo: Undo2Icon,
  "user-plus": UserPlusIcon,
  user: UserRoundIcon,
  volume: Volume2Icon,
} as const;

export type PaperIconName = keyof typeof icons;

type Props = {
  name: PaperIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export default function PaperIcon({ name, size = 18, strokeWidth = 2.15, className }: Props) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={strokeWidth} className={className} data-paper-icon={name} aria-hidden="true" focusable="false" />;
}
