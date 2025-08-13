'use client'
import React from 'react'
import { boolean } from 'zod'

type Props = {
    defaultOpen?: boolean;
    subAccounts: SubAccount[];
    sidebarOpt: AgencySidebarOption[] | SubAccountSidebarOption[];
    sidebarLogo: string;
    details: any;
    user: any;
    id: string;
};

const MenuOptions = ({ defaultOpen, sidebarOpt, sidebarLogo, subAccounts, user, id}: Props) => {
  return (
    <div>
      MenuOptions 
    </div>
  )
}

export default MenuOptions
