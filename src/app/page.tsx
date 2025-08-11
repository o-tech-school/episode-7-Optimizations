import Image from "next/image";
import type { Metadata } from "next";

import mainImg from "../../public/img.jpg"


export const metadata: Metadata = {
  title: "Home page",
};

export default function Home() {
  return (
    <>
      <div className="flex">
        <img width={540} height={540} src="img.jpg" alt="" />
        <Image width={540} height={540} quality={100} src={mainImg} placeholder="blur" alt=""/>
      </div>
    </>
  );
}
