'use client'

import { motion } from 'framer-motion'
import icon1 from '../../assets/icon3.png'
import icon2 from '../../assets/icon4.png'
import icon3 from '../../assets/icon5.png'
import icon4 from '../../assets/icon6.png'
import Image from 'next/image'
import PrimaryButton from '@/app/elements/PrimaryButton'
import { CreditCard } from 'lucide-react'

const Hero = () => {
  return (
    <section className='relative  max-w-7xl mx-auto flex justify-center items-center mt-20 overflow-hidden'>
      <div className='px-4 md:px-0 h-screen'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className='text-center mt-8 mb-2'>
            <span className='bg-blue-200 text-blue-600 font-bold px-3 p-2 text-center rounded-2xl'>
              Trusted by 1M+ users
            </span>
          </div>

          <h1 className='text-4xl text-center sm:text-3xl md:text-6xl text-black font-bold '>
            Turn scattered data into <br className='hidden sm:block' /> smart
            decisions
          </h1>

          <p className='text-base md:text-lg text-center mt-3 '>
            One simple dashboard to track your SaaS growth, MRR,{' '}
            <br className='hidden sm:block' /> churn and user behavior—without
            the chaos.
          </p>
        </motion.div>
        <div className='flex justify-center mt-6 space-x-4'>
          <PrimaryButton>Get Started For Free</PrimaryButton>
        </div>
        <div className='flex items-center gap-3 justify-center mt-4'>
          <div className='text-blue-600'>
            <CreditCard />
          </div>
          <p className='text-center  font-bold'>No credit card required</p>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Icon 1 */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className='absolute left-8 top-8 w-60 h-60 md:w-80 md:h-80 hidden sm:block'
          >
            <Image src={icon1} alt='' className='md:w-16 md:h-16' />
          </motion.div>

          {/* Icon 2 */}
          <motion.div
            animate={{ y: [0, -30, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className='absolute -right-56 top-8 w-60 h-60 md:w-80 md:h-80 hidden sm:block'
          >
            <Image src={icon2} alt='' className='md:w-16 md:h-16' />
          </motion.div>

          {/* Icon 3 */}
          <motion.div
            animate={{ y: [0, -25, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className='absolute left-3   w-60 h-60 md:w-80 hidden sm:block'
          >
            <Image src={icon3} alt='' className='md:w-16 md:h-16' />
          </motion.div>

          {/* Icon 4 */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className='absolute -right-56 - w-60 h-60 md:w-80 hidden sm:block'
          >
            <Image src={icon4} alt='' className='md:w-16 md:h-16' />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
