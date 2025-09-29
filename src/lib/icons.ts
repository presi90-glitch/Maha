import {
  Newspaper,
  Building2,
  ClipboardList,
  FileText,
  Gavel,
  GalleryVertical,
  Phone,
  Landmark,
  MessageSquareWarning,
  Car,
  Baby,
  Map,
  Shield,
  IndianRupee,
  HeartPulse,
  School,
  Leaf,
  HardHat,
  Siren,
  FireExtinguisher,
  Ambulance,
  CloudHail,
  PersonStanding,
  LucideProps,
  LucideIcon,
  Menu,
  X,
  Search,
  ExternalLink,
  Calendar,
  Tag,
  ChevronRight
} from 'lucide-react';

export type IconName = 
  | 'Newspaper' | 'Building2' | 'ClipboardList' | 'FileText' | 'Gavel' 
  | 'GalleryVertical' | 'Phone' | 'Landmark' | 'MessageSquareWarning' | 'Car' 
  | 'Baby' | 'Map' | 'Shield' | 'IndianRupee' | 'HeartPulse' | 'School' | 'Leaf' 
  | 'HardHat' | 'Siren' | 'FireExtinguisher' | 'Ambulance' | 'CloudHail' 
  | 'PersonStanding' | 'Menu' | 'X' | 'Search' | 'ExternalLink' | 'Calendar' 
  | 'Tag' | 'ChevronRight';

export const Icons: { [key in IconName]: LucideIcon } = {
  Newspaper,
  Building2,
  ClipboardList,
  FileText,
  Gavel,
  GalleryVertical,
  Phone,
  Landmark,
  MessageSquareWarning,
  Car,
  Baby,
  Map,
  Shield,
  IndianRupee,
  HeartPulse,
  School,
  Leaf,
  HardHat,
  Siren,
  FireExtinguisher,
  Ambulance,
  CloudHail,
  PersonStanding,
  Menu,
  X,
  Search,
  ExternalLink,
  Calendar,
  Tag,
  ChevronRight
};

export const Icon = ({ name, ...props }: { name: IconName } & LucideProps) => {
  const LucideIcon = Icons[name];
  if (!LucideIcon) return null;
  return <LucideIcon {...props} />;
};
