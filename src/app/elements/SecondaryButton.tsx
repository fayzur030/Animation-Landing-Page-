import Link from 'next/link'
import React, { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

const SecondaryButton = ({ children }: Props) => {
  return (
    <Link
      href=''
      className='bg-blue-200 p-2 px-4 rounded-2xl text-lg text-blue-600 font-semibold'
    >
      {children}
    </Link>
  )
}

export default SecondaryButton
