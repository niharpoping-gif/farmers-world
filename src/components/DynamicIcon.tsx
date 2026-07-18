import React from 'react';
import {
  MapPin,
  Phone,
  Droplet,
  Wrench,
  Hammer,
  Scissors,
  Activity,
  Box,
  Shield,
  Volume2,
  Sun,
  Wind,
  Package,
  Clock,
  Filter,
  Cpu,
  Leaf,
  Layers,
  Sprout,
  Settings,
  PenTool,
  Tv,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Mail,
  FileText,
  Check,
  MessageSquare,
  Award,
  Users,
  Target,
  GraduationCap,
  HelpCircle,
  TrendingUp,
  Award as QualityAward
} from 'lucide-react';

const iconMap: { [key: string]: React.ComponentType<any> } = {
  MapPin,
  Phone,
  PhoneCall: Phone, // Fallback mapping
  Droplet,
  Wrench,
  Hammer,
  Scissors,
  Activity,
  Box,
  Shield,
  Volume2,
  Sun,
  Wind,
  Package,
  Clock,
  Filter,
  Cpu,
  Leaf,
  Layers,
  Sprout,
  Settings,
  PenTool,
  Tv,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Mail,
  FileText,
  Check,
  CheckCircle: Check,
  MessageSquare,
  Award,
  Users,
  Target,
  GraduationCap,
  TrendingUp,
  QualityAward
};

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({
  name,
  className = '',
  size = 24,
  strokeWidth = 2
}) => {
  const IconComponent = iconMap[name] || HelpCircle;
  return <IconComponent className={className} size={size} strokeWidth={strokeWidth} />;
};
