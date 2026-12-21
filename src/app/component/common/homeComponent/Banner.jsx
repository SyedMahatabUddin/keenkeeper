import { Plus } from "lucide-react";
import React from "react";

export default function Banner() {
  return (
  <section className="w-full border-b border-[#bebebe45] bg-[#F8FAFC]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 flex flex-col items-center text-center gap-5">
      <p className="font-bold text-5xl text-[#1F2937]">
        Friends to keep close in your life
      </p>
      <p className="text-[16px] text-[#64748B] max-w-120 text-center ">
        Your personal shelf of meaningful connections. Browse, tend, and nurture
        the relationships that matter most.
      </p>
      <button  className="btn bg-[#244D3F] text-white "><Plus />Add a Friend</button>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <div className="py-2 px-6 bg-white shadow rounded">
             <p className="text-[#244D3F]  font-semibold text-[32px] ">10</p>
            <p className="text-[18px] text-[#64748B] ">Total Friend</p>
        </div>
        <div className="py-2 px-6 bg-white shadow rounded">
             <p className="text-[#244D3F] font-semibold text-[32px] ">2</p>
            <p className="text-[18px] text-[#64748B] ">On Track</p>
        </div>
        <div className="py-2 px-6 bg-white shadow rounded">
             <p className="text-[#244D3F] font-semibold text-[32px] ">8</p>
            <p className="text-[18px] text-[#64748B] ">Need Attention</p>
        </div>
        <div className="py-2 px-6 bg-white shadow rounded">
             <p className="text-[#244D3F] font-semibold text-[32px] ">1</p>
            <p className="text-[18px] text-[#64748B] ">Interactions This Month</p>
        </div>
      </div>
    </div>    
  </section>

  );
}
