import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../constants';
import Button from './Button';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const isActive = (path: string) => {
    return location.pathname === path ? "text-primary font-bold" : "text-neutralText hover:text-primary";
  };

  const handleReservationClick = () => {
    closeMenu();
    navigate('/reservation');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
              <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg md:text-xl">W</span>
              </div>
              <span className="text-xl md:text-2xl font-bold text-neutralText">우리치과의원</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`${isActive('/')} transition-colors`}>홈</Link>
              <Link to="/doctors" className={`${isActive('/doctors')} transition-colors`}>의료진 소개</Link>
              <Link to="/reservation" className={`${isActive('/reservation')} transition-colors`}>진료 예약</Link>
              <Button variant="accent" size="sm" onClick={() => navigate('/reservation')}>
                간편 예약 상담
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2" onClick={toggleMenu} aria-label="메뉴 열기">
              {isMenuOpen ? <X className="w-6 h-6 text-neutralText" /> : <Menu className="w-6 h-6 text-neutralText" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link 
                to="/" 
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-secondary"
                onClick={closeMenu}
              >
                홈
              </Link>
              <Link 
                to="/doctors" 
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-secondary"
                onClick={closeMenu}
              >
                의료진 소개
              </Link>
              <Link 
                to="/reservation" 
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-secondary"
                onClick={closeMenu}
              >
                진료 예약
              </Link>
              <div className="pt-4">
                <Button fullWidth variant="accent" onClick={handleReservationClick}>
                  간편 예약 상담하기
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-neutralText text-white pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Column 1: Clinic Info */}
            <div>
              <h3 className="text-xl font-bold mb-4">우리치과의원</h3>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li className="flex items-start space-x-2">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{CLINIC_INFO.address}</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{CLINIC_INFO.phone}</span>
                </li>
              </ul>
            </div>

            {/* Column 2: Hours */}
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-primary" />
                진료 시간 안내
              </h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex justify-between border-b border-gray-700 pb-2">
                  <span>평일</span>
                  <span>{CLINIC_INFO.hours.weekdays}</span>
                </li>
                <li className="flex justify-between border-b border-gray-700 pb-2 text-accent font-medium">
                  <span>야간진료 (화/목)</span>
                  <span>{CLINIC_INFO.hours.night}</span>
                </li>
                <li className="flex justify-between border-b border-gray-700 pb-2">
                  <span>토요일</span>
                  <span>{CLINIC_INFO.hours.saturday}</span>
                </li>
                <li className="flex justify-between pt-1">
                  <span>점심시간</span>
                  <span>{CLINIC_INFO.hours.lunch}</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">바로가기</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li><Link to="/doctors" className="hover:text-primary transition-colors">의료진 소개</Link></li>
                <li><Link to="/reservation" className="hover:text-primary transition-colors">온라인 상담</Link></li>
                <li><Link to="/reservation" className="hover:text-primary transition-colors">진료 예약</Link></li>
              </ul>
              <div className="mt-6">
                <p className="text-xs text-gray-500 mb-2">사업자등록번호: 123-45-67890 | 대표자: 김우리</p>
                <p className="text-xs text-gray-500">Copyright © 2024 WOORI DENTAL CLINIC. All rights reserved.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
