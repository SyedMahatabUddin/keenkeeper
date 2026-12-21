import { Suspense } from "react";
import Banner from "./component/common/homeComponent/Banner";
import Friend from "./component/common/homeComponent/Friends";

export default function Home() {
  return (
    <div >
      <Banner/>
      <Suspense fallback={<p className="text-center py-6">Loading friends...</p>}>
      <Friend/>
      </Suspense>
    </div>
  );
}
