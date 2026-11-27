"use client";
import { useWishlist } from "@/context/WishlistContext";
import { GetCart } from "@/actions/cart.action";
import { useState, useEffect } from "react";
import Link from "next/link";
import { MdEmail , MdPerson2  } from "react-icons/md";
import {
  FaTruck,
  FaGift,
  FaPhoneAlt,
  FaRegUser,
  FaInbox,
  FaSignOutAlt,
} from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { IoPersonAdd, IoLocation } from "react-icons/io5";
import {
  LuHeadset,
  LuHeart,
  LuMenu,
  LuSearch,
  LuShoppingCart,
  LuUser,
  LuX,
  LuChevronDown,
} from "react-icons/lu";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";





const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
];

const LOGO_URL =
  "https://e-commerce-fresh-cart-tau.vercel.app/freshcart-logo.svg";

const categoryLinks = [
  { label: "All Categories", href: "/categories" },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Women's Fashion", href: "/category/women's-fashion" },
  { label: "Men's Fashion", href: "/category/men's-fashion" },
  { label: "Beauty & Health", href: "/category/beauty-and-health" },
];

export default function Navbar() {
  const { data: session, status } = useSession();
  const { wishlistCount } = useWishlist();
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  
  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const body = document.body;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";

    return () => {
      body.style.position = "";
      body.style.top = "";
      body.style.left = "";
      body.style.right = "";
      body.style.width = "";

      window.scrollTo(0, scrollY);
    };
  }, [open]);

  // Cart Count
  useEffect(() => {
    async function fetchCartCount() {
      if (status !== "authenticated") {
        setCartCount(0);
        return;
      }

      try {
        const data = await GetCart();

        if (data.status === "success") {
          const total = data.data.products.reduce(
            (sum: number, item: { count: number }) => sum + item.count,
            0,
          );

          setCartCount(total);
        } else {
          setCartCount(0);
        }
      } catch (error) {
        console.error("Cart count error:", error);
        setCartCount(0);
      }
    }

    fetchCartCount();

    window.addEventListener("cartUpdated", fetchCartCount);

    return () => {
      window.removeEventListener("cartUpdated", fetchCartCount);
    };
  }, [status]);

  function handleSignOut() {
    signOut({
      redirect: true,
      callbackUrl: "/signin",
    });
  }

  return (
    <>
      <div className="hidden w-full border-b border-[#f3f4f6] bg-white md:block">
        <div className="mx-auto flex h-10 max-w-384 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-sm leading-5 font-medium text-[#6a7282]">
              <FaTruck className="text-1xl text-green-600" />
              Free Shipping on Orders 500 EGP
            </span>
            <span className="flex items-center gap-2 text-sm leading-5 font-medium text-[#6a7282]">
              <FaGift className="text-1xl text-green-600" />
              New Arrivals Daily
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <Link
                href="tel:+18001234567"
                className="flex items-center gap-1.5 text-sm leading-5 font-medium text-[#6a7282] transition-colors hover:text-green-600"
              >
                <FaPhoneAlt />
                +1 (800) 123-4567
              </Link>
              <Link
                href="mailto:support@freshcart.com"
                className="flex items-center gap-1.5 text-sm leading-5 font-medium text-[#6a7282] transition-colors hover:text-green-600"
              >
                <MdEmail />
                support@freshcart.com
              </Link>
            </div>
            <span className="h-4 w-px bg-[#e5e7eb]" aria-hidden="true" />
            <div className="flex items-center gap-3">
              {status === "unauthenticated" ? (
                <>
                  <Link
                    className="flex items-center gap-1.5 text-sm leading-5 font-medium text-[#4a5565] transition-colors hover:text-green-600"
                    href="/signin"
                  >
                    <MdPerson2 />
                    Sign In
                  </Link>
                  <span
                    className="h-3.5 w-px bg-[#e5e7eb]"
                    aria-hidden="true"
                  />
                  <Link
                    className="flex items-center gap-1.5 text-sm leading-5 font-semibold text-[#4a5565] transition-colors hover:text-green-600"
                    href="/signup"
                  >
                    <IoPersonAdd />
                    Sign Up
                  </Link>
                </>
              ) : (
                <Link
                  className="flex items-center gap-2 text-sm leading-5 font-semibold text-[#364153] transition-colors hover:text-brand"
                  href="/profile"
                >
                  <img
                    alt={session?.user?.name || "User"}
                    className="h-5 w-5 rounded-full object-cover ring-1 ring-brand/30"
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(session?.user?.name || "User")}&background=16a34a&color=fff&bold=true`}
                  />
                  <span className="max-w-30 truncate">
                    {session?.user?.name?.split(" ")[0] || "User"}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 w-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.08)]">
        <div className="mx-auto flex h-16 max-w-384 items-center justify-between gap-3 px-4 md:h-18 md:gap-4 lg:gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 flex items-center"
            aria-label="FreshCart home"
          >
            <Image
              src={LOGO_URL}
              alt="FreshCart"
              width={160}
              height={32}
              className="h-7 w-auto md:h-8"
            />
          </Link>

          {/* Search - Desktop */}
          <form
            role="search"
            className="relative hidden flex-1 max-w-110 xl:max-w-120 md:block"
            action="/products"
            method="GET"
          >
            <input
              type="search"
              name="search"
              aria-label="Search for products, brands and more"
              placeholder="Search for products, brands and more..."
              className="h-11 w-full rounded-full border border-gray-200 bg-white py-2.5 pr-12 pl-5 text-sm font-normal text-[#364153] outline-none placeholder:text-[#99a1af] focus:border-brand transition-colors"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute top-1/2 right-1 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white bg-green-600 transition-colors hover:bg-[#15803d]"
            >
              <LuSearch size={16} />
            </button>
          </form>

          {/* Nav Links - Desktop */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-6 ">
            {links.map((link) =>
              link.label === "Categories" ? (
                <div key={link.href} className="relative group py-2">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-[15px] font-medium text-[#4a5565] transition-colors hover:text-[#15803d] group-hover:text-brand"
                  >
                    <span>{link.label}</span>
                    <LuChevronDown
                      size={12}
                      className="text-[#6a7282] transition-transform duration-200 group-hover:rotate-180 group-hover:text-brand"
                    />
                  </Link>

                  {/* Dropdown */}
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute top-full left-0 pt-1 z-50 min-w-52.5">
                    <div className="rounded-2xl bg-white py-3 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.1)] border border-gray-100 flex flex-col gap-2">
                      {categoryLinks.map((cat) => (
                        <Link
                          key={cat.href}
                          href={cat.href}
                          className="text-[15px] font-medium text-[#364153] transition-colors hover:text-[#15803d]"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[15px] font-medium text-[#4a5565] transition-colors hover:text-[#15803d]"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-2.5 sm:gap-3 md:gap-4 shrink-0">
            {/* Support - Desktop only */}
            <Link
              href="/contactus"
              className="hidden items-center gap-2.5 xl:flex"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0fdf4] text-brand">
                <LuHeadset size={18} />
              </span>
              <span className="flex flex-col text-left">
                <span className="text-[11px] leading-3 font-medium text-[#99a1af]">
                  Support
                </span>
                <span className="text-xs leading-4 font-semibold text-[#364153]">
                  24/7 Help
                </span>
              </span>
            </Link>

            <span
              className="hidden h-5 w-px bg-gray-200 xl:block"
              aria-hidden="true"
            />

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative flex h-9 w-9 items-center justify-center text-[#4a5565] transition-colors hover:text-brand hover:text-[#15803d]"
            >
              <LuHeart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label={`Cart ${cartCount} items`}
              className="relative flex h-9 w-9 items-center justify-center text-[#4a5565] transition-colors hover:text-[#15803d]"
            >
              <LuShoppingCart size={22} />

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-green-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* Sign In - Desktop */}
            {status === "unauthenticated" ? (
              <>
                <Link
                  href="/signin"
                  className="hidden md:flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors bg-green-600 hover:bg-[#15803d]"
                >
                  <LuUser size={14} />
                  <span>Sign In</span>
                </Link>
              </>
            ) : (
              <div className="relative group">
                {/* Profile Button */}
                <button
                  type="button"
                  className="flex items-center gap-2.5 rounded-full bg-[#f0fdf4] border border-[#bbf7d0] py-1 pl-1 pr-3.5 text-sm font-semibold text-[#14532d] shadow-2xs transition-all hover:bg-[#dcfce7] hover:border-brand cursor-pointer"
                  title="My Profile"
                >
                  <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-brand/30">
                    <img
                      alt={session?.user?.name || "User"}
                      className="h-full w-full object-cover"
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(session?.user?.name || "User")}&background=16a34a&color=fff&bold=true`}
                    />
                  </span>

                  <span className="max-w-30 truncate">
                    {session?.user?.name?.split(" ")[0] || "User"}
                  </span>

                  <IoIosArrowDown
                    className="text-[10px] text-[#14532d]/70 transition-transform duration-200 group-hover:rotate-180"
                    aria-hidden="true"
                  />
                </button>
                {/* Dropdown Menu */}
                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute top-full right-0 pt-2 z-50 min-w-52">
                  <div className="rounded-2xl bg-white p-2 shadow-[0_10px_30px_rgba(0,0,0,0.12)] border border-gray-100 flex flex-col">
                    {/* User Info */}
                    {/* User Info */}
                    <div className="px-3 py-2 border-b border-gray-100">
                      <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">
                        Signed in as
                      </p>

                      <p className="text-sm font-bold text-gray-900 truncate">
                        {session?.user?.name?.split(" ")[0] || "User"}
                      </p>

                      <p className="text-xs text-gray-400 truncate mt-0.5">
                        {session?.user?.email}
                      </p>
                    </div>

                    {/* My Profile */}
                    <Link
                      href="/profile"
                      className="flex items-center gap-2.5 px-3 py-2 mt-1 text-sm font-medium text-gray-700 rounded-xl hover:bg-[#f0fdf4] hover:text-brand transition-colors"
                    >
                      <FaRegUser className="text-xs w-4 text-green-600" />
                      <span>My Profile</span>
                    </Link>

                    {/* My Addresses */}
                    <Link
                      href="/profile/addresses"
                      className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-gray-700 rounded-xl hover:bg-[#f0fdf4] hover:text-brand transition-colors"
                    >
                      <IoLocation className="text-xs w-4 text-green-600" />
                      <span>My Addresses</span>
                    </Link>

                    {/* My Orders */}
                    <Link
                      href="/orders"
                      className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-gray-700 rounded-xl hover:bg-[#f0fdf4] hover:text-green-600 transition-colors"
                    >
                      <FaInbox className="text-xs w-4 text-green-600" />
                      <span>My Orders</span>
                    </Link>

                    <div className="my-1 border-t border-gray-100" />

                    {/* Sign Out */}
                    <button
                      onClick={handleSignOut}
                      type="button"
                      className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-red-600 rounded-xl hover:bg-red-50 transition-colors w-full text-left cursor-pointer"
                    >
                      <FaSignOutAlt className="text-xs w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label="Open mobile menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 text-white transition-colors hover:bg-[#15803d] lg:hidden shrink-0"
            >
              <LuMenu size={20} />
            </button>
          </div>
        </div>

        {/* Overlay */}
        <div
          className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 lg:hidden ${
            open ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setOpen(false)}
          aria-hidden={!open}
        />

        {/* Mobile Sidebar */}
        <aside
          className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-4">
            <Link
              href="/"
              className="flex items-center"
              onClick={() => setOpen(false)}
            >
              <Image
                src={LOGO_URL}
                alt="FreshCart"
                width={160}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200"
            >
              <LuX size={18} />
            </button>
          </div>

          {/* Search Mobile */}
          <form
            role="search"
            className="border-b border-gray-100 p-4"
            action="/products"
            method="GET"
          >
            <div className="relative">
              <input
                type="search"
                name="search"
                placeholder="Search products..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pr-12 pl-4 text-sm text-[#364153] outline-none transition-colors placeholder:text-[#99a1af] focus:border-green-700 focus:bg-white "
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-brand text-white transition-colors bg-green-600 hover:bg-[#15803d]"
              >
                <LuSearch size={16} />
              </button>
            </div>
          </form>

          {/* Links Mobile */}
          <nav className="p-4">
            <div className="space-y-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-[#f0fdf4] hover:text-green-600"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="mx-4 border-t border-gray-100" />

          {/* Wishlist + Cart Mobile */}
          <div className="space-y-1 p-4">
            <Link
              href="/wishlist"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#f0fdf4]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fef2f2]">
                  <LuHeart size={16} className="text-red-500" />
                </span>
                <span className="font-medium text-gray-700">Wishlist</span>
              </div>
            </Link>

            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#f0fdf4]"
            >
              <div className="flex items-center gap-3">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f0fdf4]">
                  <LuShoppingCart size={16} className="text-green-600" />

                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </span>
              </div>
            </Link>
          </div>

          <div className="mx-4 border-t border-gray-100" />

          {/* Auth Buttons */}
          <div className="px-4 py-6">
            <div className="grid grid-cols-2 gap-3">
              {status === "unauthenticated" ? (
                <>
                  <Link
                    href="/signin"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-xl bg-brand px-4 py-3 font-semibold text-white transition-colors bg-green-600 hover:bg-[#15803d]"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center rounded-xl border-2 border-brand border-green-700 text-green-700 px-4 py-3 font-semibold text-brand transition-colors hover:bg-[#f0fdf4]"
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <div className="px-5 py-4 space-y-3 w-[280px]">
                  <Link
                    className="flex items-center gap-3 rounded-2xl bg-[#f0fdf4] border border-[#bbf7d0] p-3 transition-colors hover:bg-[#dcfce7]"
                    href="/profile"
                  >
                    <span className="relative flex h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-brand/40">
                      <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(session?.user?.name || "User")}&background=16a34a&color=fff&bold=true`}
                        alt=""
                      />
                    </span>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="font-bold text-[#14532d] truncate text-base">
                        {session?.user?.name?.split(" ")[0] || "User"}
                      </span>
                      <span className="text-xs text-green-400 font-medium">
                        Go to Profile →
                      </span>
                    </div>
                  </Link>
                  <button
                    onClick={handleSignOut}
                    type="button"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50/70 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 cursor-pointer"
                  >
                    <FaSignOutAlt className="text-xs" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Support Mobile */}
          <Link
            href="/contactus"
            onClick={() => setOpen(false)}
            className="mx-4 mt-2 mb-6 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-colors hover:bg-[#f0fdf4]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dcfce7] text-brand">
              <LuHeadset size={18} />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-gray-700">
                Need Help?
              </span>
              <span className="text-sm text-brand">Contact Support</span>
            </span>
          </Link>
        </aside>
      </header>
    </>
  );
}
