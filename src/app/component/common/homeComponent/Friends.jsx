import Image from "next/image";
import Link from "next/link";
import React, { use } from "react";
const appPromise = fetch("http://localhost:3000/friends.json").then((res) =>
  res.json(),
);
export default function Friend() {
  const apps = use(appPromise);
  return (
    <section className="max-w-6xl mx-auto">
      <p className="text-xl px-8 pt-8 font-semibold">Your Friends</p>
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 py-6 px-4 sm:px-6 lg:px-8 ">
        {apps.friends.map((friend) => (
          <Link href={`/friend/${friend.id}`} key={friend.id}>
            <div
              key={friend.id}
              className="bg-white p-8 flex flex-col items-center gap-2 rounded-lg shadow-sm">
              <Image
                className="rounded-full"
                src={friend.picture || "/facebook.png"}
                alt={friend.name}
                width={80}
                height={80}/>
              <p className="text-[20px] font-semibold text-[#1F2937]">
                {friend.name}
              </p>
              <p className="text-[12px] text-[#64748B]">
                {friend.days_since_contact}d ago
              </p>
              <p className="text-[12px] text-[#64748B]">{friend.lastContact}</p>
              <div className="flex gap-2 flex-wrap justify-center">
                {friend.tags.map((tag, index) => (
                  <p
                    key={index}
                    className="text-[12px] font-medium text-[#244D3F] uppercase bg-green-200 px-2 py-1.5 rounded-full"
                  >
                    {tag}
                  </p>
                ))}
              </div>
              <p
                className={`text-[12px] font-medium text-[#FFFFFF] px-2 py-1.5 rounded-full ${
                  friend.status === "Overdue"
                    ? "bg-[#EF4444]"
                    : friend.status === "Almost Due"
                      ? "bg-[#EFAD44]"
                      : "bg-[#244D3F]"
                }`}>
                {friend.status}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
    // <section className="w-full bg-[#F8FAFC]">
    //   <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-[#1F2937]">
    //     <p className="text-xl font-semibold">Your Friends</p>
    //     <div>
    //       <div className="bg-white p-8 flex flex-col items-center gap-2">
    //         <Image
    //           src="/facebook.png"
    //           alt="Landscape picture"
    //           width={80}
    //           height={80}
    //         />
    //         <p className="text-[20px] font-semibold text-[#1F2937] ">David Kim</p>
    //         <p className="text-[12px] text-[#64748B]">62days ago</p>
    //         <p className="text-[12px] font-medium text-[#244D3F] uppercase bg-green-200 px-2 py-1.5 rounded-full">tags</p>
    //         <p className="text-[12px] font-medium text-[#FFFFFF] bg-[#EFAD44] px-2 py-1.5 rounded-full">Status</p>
    //       </div>
    //     </div>
    //   </div>
    // </section>
  );
}
