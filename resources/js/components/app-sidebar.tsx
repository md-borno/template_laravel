import { Link } from '@inertiajs/react';
import {
    Briefcase,
    ExternalLink,
    FolderKanban,
    Globe,
    Home,
    Info,
    LayoutGrid,
    Mail,
    MessageSquare,
    Newspaper,
    PhoneCall,
    UserPlus,
    Wrench,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Branding, Nav & Footer',
        href: '/dashboard/site-settings',
        icon: Globe,
    },
    {
        title: 'Home Page',
        href: '/dashboard/home-page',
        icon: Home,
    },
    {
        title: 'Services',
        href: '/dashboard/services',
        icon: Wrench,
    },
    {
        title: 'Portfolio & Projects',
        href: '/dashboard/portfolio',
        icon: FolderKanban,
    },
    {
        title: 'About Us',
        href: '/dashboard/about-us',
        icon: Info,
    },
    {
        title: 'Careers & Jobs',
        href: '/dashboard/careers',
        icon: Briefcase,
    },
    {
        title: 'Blog Posts',
        href: '/dashboard/blog',
        icon: Newspaper,
    },
    {
        title: 'Contact Page',
        href: '/dashboard/contact',
        icon: PhoneCall,
    },
    {
        title: 'Products, FAQs & Legal',
        href: '/dashboard/pages',
        icon: Mail,
    },
    {
        title: 'User Messages',
        href: '/user-messages',
        icon: MessageSquare,
    },
    {
        title: 'Admin Users',
        href: '/register',
        icon: UserPlus,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'View Live Website',
        href: '/',
        icon: ExternalLink,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
