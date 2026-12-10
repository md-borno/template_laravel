import {
    Activity,
    Bot,
    Boxes,
    Briefcase,
    CheckCircle2,
    Cloud,
    Code,
    Code2,
    Compass,
    Cpu,
    Database,
    Eye,
    Fingerprint,
    Gauge,
    Globe,
    Heart,
    Layers,
    LayoutGrid,
    Lock,
    Monitor,
    Rocket,
    Server,
    ShieldCheck,
    Sliders,
    Smartphone,
    Sparkles,
    Terminal,
    TrendingUp,
    Users,
    Workflow,
    Wrench,
    Zap,
    type LucideIcon,
} from 'lucide-react';

export const CMS_ICON_MAP: Record<string, LucideIcon> = {
    Code,
    Code2,
    Cpu,
    Globe,
    Layers,
    ShieldCheck,
    Sparkles,
    Bot,
    Database,
    Boxes,
    Zap,
    Heart,
    Users,
    LayoutGrid,
    Server,
    Workflow,
    Terminal,
    Rocket,
    Briefcase,
    Cloud,
    Lock,
    Smartphone,
    Monitor,
    TrendingUp,
    Compass,
    Activity,
    Sliders,
    Fingerprint,
    Gauge,
    CheckCircle2,
    Eye,
    Wrench,
};

export const CMS_ICON_NAMES = Object.keys(CMS_ICON_MAP);

export function DynamicCmsIcon({
    name,
    className = 'h-6 w-6',
}: {
    name?: string | null;
    className?: string;
}) {
    const Icon = (name && CMS_ICON_MAP[name]) || Code;
    return <Icon className={className} />;
}
