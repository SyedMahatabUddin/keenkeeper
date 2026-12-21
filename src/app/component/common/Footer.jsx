
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <div>
      <footer className="bg-[#244D3F] flex flex-col items-center ">
       <div className="flex flex-col items-center py-10 gap-3">
        <h1 className="text-5xl font-bold text-white">KeenKeeper</h1>
        <p className="text-[16px] font-light text-white">
          Your personal shelf of meaningful connections. Browse, tend, and
          nurture the relationships that matter most.
        </p>

        <div className="items-center flex flex-col text-white">
          <p>Social Links</p>
          <div className="flex gap-3 pt-1 ">
            <Link href="">
            <Image src="/instagram.png" alt="..." width={24} height={24}></Image>
            </Link>
            <Image src="/facebook.png" alt="..." width={24} height={24}></Image>
            <Image src="/twitter.png" alt="..." width={24} height={24}></Image>
          </div>
        </div>


       </div>

        <div className="py-5 px-10 text-white w-full  flex justify-between border-t border-[#bebebe45] ">

         <p className="text-[16px] font-light ">© 2026 KeenKeeper. All rights reserved.</p>
         <div>
          <Link href="/pageComponent/stats"> <span>Privacy Policy </span></Link>
          <Link href="/pageComponent/timeline"> <span> Terms of Service </span></Link>
          <Link href="/pageComponent/stats"> <span>Cookies </span></Link>
         
         </div>
        </div>
      </footer>
    </div>
  );
}
