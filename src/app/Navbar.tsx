'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import PrimaryButton from './elements/PrimaryButton'

const navItems = [
  { label: 'Features', href: '/' },
  { label: 'Benefits', href: '/benefits' },
  { label: 'Integrations', href: '/integrations' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/faq' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className='bg-white shadow-md sticky top-0 z-50'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        {/* Desktop & Mobile wrapper */}
        <div className='flex justify-between items-center py-2'>
          {/* Logo */}
          <Link href='/' className='text-3xl font-bold'>
            Alytics
          </Link>

          {/* Desktop Menu */}
          <div className='hidden xl:flex flex-1 justify-center items-center space-x-8'>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className='text-gray-700 hover:text-black text-xl font-medium'
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Button */}
          <div className='hidden xl:flex'>
            <PrimaryButton>Get Template</PrimaryButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className='xl:hidden text-gray-700 hover:text-black'
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className='xl:hidden mt-2 space-y-2 px-2 pb-4'>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className='block text-gray-700 py-2 text-lg hover:text-black'
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile Button */}
            <div className='pt-3'>
              <PrimaryButton>Get Template</PrimaryButton>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
