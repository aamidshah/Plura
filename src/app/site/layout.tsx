import Navigation from '@/components/site/navigation'
import { ClerkProvider } from '@clerk/nextjs'
import React from 'react'
import { dark} from '@clerk/themes'

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    //  <div className="min-h-screen flex flex-col">
 <ClerkProvider 
      appearance={{
        baseTheme  : dark
      }}>
      <Navigation />
      <main className="h-full">{children}</main>
</ClerkProvider>  )
}

export default layout