'use client';

import { Home, FileText, FolderOpen, Code, MessageSquare, LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Meus Prompts', href: '/meus-prompts', icon: FileText },
  { name: 'Meus Projetos', href: '/meus-projetos', icon: FolderOpen },
  { name: 'Editor de Código', href: '/editor', icon: Code },
  { name: 'Feedback', href: '/feedback', icon: MessageSquare },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-[72px] w-60 h-[calc(100vh-72px)] bg-[var(--synthify-sidebar)] border-r border-[var(--synthify-border)] py-6 px-4">
      <nav className="flex flex-col">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                w-full h-12 rounded-[10px] px-4 mb-2 flex items-center gap-3 text-[15px] font-medium transition-all duration-200 cursor-pointer
                ${
                  isActive
                    ? 'bg-[var(--synthify-bg)] text-synthify-blue-primary border-l-[3px] border-synthify-yellow'
                    : 'bg-transparent text-[var(--synthify-text-secondary)] hover:bg-[var(--synthify-bg)] hover:text-synthify-blue-primary border-l-[3px] border-transparent'
                }
              `}
            >
              <Icon size={20} className={isActive ? 'text-synthify-yellow' : ''} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <button className="absolute bottom-6 left-4 right-4 h-12 rounded-[10px] px-4 flex items-center gap-3 text-[15px] font-medium text-[#FF9F43] hover:bg-[var(--synthify-bg)] transition-all duration-200 cursor-pointer">
        <LogOut size={20} />
        <span>Sair</span>
      </button>
    </aside>
  );
}
