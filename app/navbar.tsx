import "./globals.css";
import Link from "next/link";

export default function Navbar() {
  const navLinks = [
    { title: "Index", href: "/" },
    { title: "Posts", href: "/posts" },
    { title: "Projetos", href: "/projetos" },
    { title: "Notes", href: "/notes" },
  ];

  return (
    <div className="bg-white/5 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <Link
              href={"/"}
              className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-700 bg-clip-text hover:text-transparent animated-gradient-x transition-all duration-700"
            >
              Index
            </Link>
          </div>
          <nav className="hidden lg:flex items-center gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="px-4 py-2 text-xl font-bold bg-linear-to-r from-blue-900 to-purple-700 bg-clip-text hover:text-transparent animated-gradient-x transition-all duration-300"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
