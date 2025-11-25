'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import Image from 'next/image'
import heroImg from '../../assets/increase.png'

const HeroImage = () => {
  const { scrollY } = useScroll()

  const rawRotate = useTransform(scrollY, [0, 400], [15, 0])
  const rotate = useSpring(rawRotate, {
    stiffness: 50,
    damping: 20,
  })

  const rawY = useTransform(scrollY, [0, 400], [180, 0])
  const y = useSpring(rawY, { stiffness: 50, damping: 20 })

  const rawScale = useTransform(scrollY, [0, 400], [1.05, 1])
  const scale = useSpring(rawScale, { stiffness: 50, damping: 20 })

  return (
    <div className='max-w-7xl mx-auto flex items-center justify-center overflow-hidden'>
      <motion.div style={{ rotate, y, scale }}>
        <Image
          src={heroImg}
          alt='Hero Image'
          className='w-full h-auto select-none pointer-events-none'
        />
      </motion.div>
    </div>
  )
}

export default HeroImage
