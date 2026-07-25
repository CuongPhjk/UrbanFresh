"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang Chủ', path: '/' },
    { name: 'Tính Năng', path: '/products' },
    { name: 'Giải Pháp', path: '/solutions' },
    { name: 'Bảng Giá', path: '/pricing' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-white py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-emerald-500 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl shadow-md group-hover:bg-emerald-600 transition-colors">
            U
          </div>
          <span className="font-extrabold text-2xl tracking-tight text-gray-800">Urban<span className="text-emerald-500">Fresh</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className={`font-semibold transition-colors hover:text-emerald-500 ${isActive ? 'text-emerald-600' : 'text-gray-600'}`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link href="/waitlist" className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-full transition-all shadow-md shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-0.5">
            Đăng Ký Sớm
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-600 hover:text-emerald-500"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen 
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            }
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex flex-col py-4 px-6 animate-in slide-in-from-top-4 duration-300">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-4 font-semibold border-b border-gray-50 transition-colors ${isActive ? 'text-emerald-600' : 'text-gray-700'}`}
              >
                {link.name}
              </Link>
            )
          })}
          <Link 
            href="/waitlist"
            onClick={() => setMobileMenuOpen(false)} 
            className="mt-6 bg-emerald-500 text-white font-bold py-3 px-6 rounded-full text-center shadow-md shadow-emerald-500/30"
          >
            Đăng Ký Sớm
          </Link>
        </div>
      )}
    </header>
  );
}
