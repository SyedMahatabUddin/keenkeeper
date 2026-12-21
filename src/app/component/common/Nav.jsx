'use client'
import { ChartLine, Clock3, House} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function Header() {
 const pathname = usePathname();
 const navItems= [
  {href:'/',label:'Home', icon:House},
  {href:'/pageComponent/timeline',label:'Timeline', icon:Clock3},
  {href:'/pageComponent/stats',label:'Stats', icon:ChartLine},
 ];
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <Link href="/" className="text-2xl tracking-tight select-none">
            <span className="font-extrabold text-[#1F2937]">Keen</span>
            <span className="font-semibold text-[#244D3F]">Keeper</span>
          </Link>
        </div>
        <div className="flex-none">

          <ul className="menu menu-horizontal px-1">
            {navItems.map(({href,label, icon : Icon})=> {
         const isActive = pathname === href;
          return(
            <li key={href}>
              <Link href={href} className={
                isActive 
                ? "bg-[#244D3F] text-white"
                : "text-[#64748B] hover:text-[#1F2937]"
              }>
                <Icon className="w-4 h-4"/>
                <span>{label}</span>
              </Link>
            </li>
          )
            }) }
          </ul>

        </div>
      </div>
    </div>
  );
}
