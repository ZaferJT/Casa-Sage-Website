'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/book', label: 'Book' },
    { href: '/guide', label: 'Guide' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-semibold text-[#BCB88A]">Casa Sage</span>
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === item.href
                    ? 'text-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="bg-[#BCB88A] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#9A9770] transition-colors"
            >
              Reserve
            </Link>
          </div>
          <div className="md:hidden">
            <Link
              href="/book"
              className="bg-[#BCB88A] text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Reserve
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

