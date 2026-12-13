import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="bg-brand-cream/80 border-b border-gray-200/60 py-3 text-xs" aria-label="Breadcrumb">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12">
        <ol className="flex items-center gap-2 text-gray-500 font-medium flex-wrap">
          <li>
            <Link to="/" className="flex items-center gap-1 hover:text-brand transition-colors">
              <Home size={13} />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center gap-2">
                <ChevronRight size={13} className="text-gray-400 shrink-0" />
                {item.path && !isLast ? (
                  <Link to={item.path} className="hover:text-brand transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-brand font-bold" aria-current="page">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};
