'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  {
    name: '대시보드',
    href: '/',
    icon: '📊',
  },
  {
    name: '로그 목록',
    href: '/logs',
    icon: '📋',
  },
  {
    name: '실시간 모니터링',
    href: '/monitoring',
    icon: '📡',
  },
  {
    name: '통계',
    href: '/statistics',
    icon: '📈',
  },
  {
    name: '알림 설정',
    href: '/notifications',
    icon: '🔔',
  },
  {
    name: '설정',
    href: '/settings',
    icon: '⚙️',
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
