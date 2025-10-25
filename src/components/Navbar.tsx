import React from "react";
import Link from "next/link";
import Image from "next/image";
import Searchbar from "./Searchbar";

const Navbar = () => {
  return (
    <div className="w-full flex items-center justify-between border-b border-gray-200 pb-4">
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.png"
          alt="log image"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="hidden md:block test-md font-medium tracking-wider">
          Client Shop
        </p>
      </Link>
      <div className="">
        <Searchbar />
      </div>
    </div>
  );
};

export default Navbar;
