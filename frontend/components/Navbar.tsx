import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 py-4 shadow-sm bg-white">
      <Image
        src="/images/loog.png"
        alt="Logo"
        width={50}
        height={50}
      />
      <div className="flex text-black gap-6 text-gray-700 mr-20">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/shop">Shop</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/login">Login</Link>
        <Link href="/cart">Cart</Link>
      </div>
    </nav>
  );
};

export default Navbar;