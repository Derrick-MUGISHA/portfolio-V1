"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Menu,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";
import { Button } from "@/app/(visitors)/components/ui/button";
import MobileMenu from "../mobile-menu";
import Image from "next/image";

export default function ResponsiveNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Work", path: "/work" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      icon: <Github className="h-6 w-6" />,
      url: "https://github.com/Derrick-MUGISHA",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="h-6 w-6" />,
      url: "www.linkedin.com/in/derrickmugisha",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check if a path is active (exact match or starts with for nested routes)
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === path;
    }
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`fixed top-5 left-0 right-0 z-50 transition-all duration-300 w-1/2 align-middle mx-auto rounded-full shadow-md space-x-1  ${
          scrolled
            ? "bg-[#27272A]/80 backdrop-blur-md shadow-md"
            : "bg-black/30 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto rounded-lg px-2 py-2 flex items-center justify-around">
          <Link
            href="/"
            className="text-xl font-bold text-white flex items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mr-2"
            >
              <motion.div
                
              animate={{ rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 2,
                }}
                className="w-16 h-16 relative bg-[#27272A] rounded-full overflow-hidden border border-white/20 flex items-center shadow-lg justify-center -z-100"
              >
               <motion.span
                initial={{ rotate: -10 }}
                animate={{ rotate: 0 }}
                >
                <Image
                  src="/favicon.svg"
                  alt="Logo"
                  width={80}
                  height={80}
                  className="object-contain"
                />
                </motion.span>
              </motion.div>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
              >
                <Link href={item.path} className="relative group">
                  <span
                    className={`text-md font-medium transition-colors group-hover:text-white ${
                      isActive(item.path) ? "text-white" : "text-white/70"
                    }`}
                  >
                    {item.name.toUpperCase()}
                  </span>
                  {isActive(item.path) && (
                    <motion.span
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-white rounded-full"
                      layoutId="navIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
                aria-label={link.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
              >
                {link.icon}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <Button
                asChild
                variant="outline"
                className="ml-4 bg-white text-black hover:text-black rounded-full p-4 shadow-md hover:bg-white/90 border-none"
              >
                <Link href="/contact">LET'S TALK</Link>
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white"
            aria-label="Open menu"
          >
            <Menu className="h-8 w-8" />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
