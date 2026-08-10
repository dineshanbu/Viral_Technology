import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  currentPage: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ currentPage }) => {
  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
      <ol className="flex items-center gap-2 text-xs md:text-sm text-gray-400 font-medium">
        <li>
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
        </li>
        <li className="flex items-center text-gray-600">
          <ChevronRight className="w-3.5 h-3.5" />
        </li>
        <li className="text-[#FFC700] font-semibold">{currentPage}</li>
      </ol>
    </nav>
  );
};
