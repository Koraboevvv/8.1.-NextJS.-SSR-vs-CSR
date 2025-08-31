import Link from "next/link";
import { memo } from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-600">loggooo</h1>

        <div className="flex gap-6 text-gray-700 font-medium">
          <Link
            href="/"
            className="hover:text-blue-600 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="hover:text-blue-600 transition-colors"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="hover:text-blue-600 transition-colors"
          >
            Contact
          </Link>
          <Link
            href="/comments"
            className="hover:text-blue-600 transition-colors"
          >
            Comments
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default memo(Header);
