import Link from 'next/link'
import React, { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

const PrimaryButton = ({ children }: Props) => {
  return (
    <Link
      href=''
      className='bg-blue-500 p-2 px-3 font-semibold text-white rounded-xl space-x-4 2xl:text-2xl '
    >
      {children}
    </Link>
  )
}

export default PrimaryButton
