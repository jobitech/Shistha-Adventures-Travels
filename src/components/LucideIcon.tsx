import React from 'react';
import {
  Bus,
  Sparkles,
  Compass,
  Heart,
  Briefcase,
  GraduationCap,
  Shield,
  Settings,
  Map,
  PhoneCall,
  Search,
  MessageSquare,
  FileSpreadsheet,
  CheckCircle,
  HelpCircle,
  Clock,
  Phone,
  Send,
  Star,
  Calendar,
  Users,
  MapPin,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkle,
  ArrowRight
} from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const LucideIcon: React.FC<LucideIconProps> = ({ name, className = '', size = 24 }) => {
  switch (name) {
    case 'Bus':
      return <Bus className={className} size={size} />;
    case 'Sparkles':
      return <Sparkles className={className} size={size} />;
    case 'Compass':
      return <Compass className={className} size={size} />;
    case 'Heart':
      return <Heart className={className} size={size} />;
    case 'Briefcase':
      return <Briefcase className={className} size={size} />;
    case 'GraduationCap':
      return <GraduationCap className={className} size={size} />;
    case 'Shield':
      return <Shield className={className} size={size} />;
    case 'Settings':
      return <Settings className={className} size={size} />;
    case 'Map':
      return <Map className={className} size={size} />;
    case 'PhoneCall':
      return <PhoneCall className={className} size={size} />;
    case 'Search':
      return <Search className={className} size={size} />;
    case 'MessageSquareText':
      return <MessageSquare className={className} size={size} />;
    case 'ReceiptText':
      return <FileSpreadsheet className={className} size={size} />;
    case 'CheckCircle2':
      return <CheckCircle className={className} size={size} />;
    case 'SparklingRoad':
      return <Sparkle className={className} size={size} />;
    case 'ArrowRight':
      return <ArrowRight className={className} size={size} />;
    case 'Clock':
      return <Clock className={className} size={size} />;
    default:
      return <HelpCircle className={className} size={size} />;
  }
};
