import Link from "next/link";
import {
  LuPhone,
  LuMail,
  LuMapPin,
  LuFacebook,
  LuInstagram,
  LuLinkedin,
} from "react-icons/lu";
import {
  FaXTwitter,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaTruck,
  FaRotateLeft,
  FaShieldHalved,
  FaHeadset,
} from "react-icons/fa6";
import Image from "next/image";

const LOGO_URL =
  "https://e-commerce-fresh-cart-tau.vercel.app/freshcart-logo.svg";

const shopLinks = [
  { label: "All Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Electronics", href: "/category/electronics" },
  { label: "Men's Fashion", href: "/category/men's-fashion" },
  { label: "Women's Fashion", href: "/category/women's-fashion" },
];

const accountLinks = [
  { label: "My Account", href: "/profile" },
  { label: "Order History", href: "/orders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shopping Cart", href: "/cart" },
  { label: "Sign In", href: "/signin" },
  { label: "Create Account", href: "/signup" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contactus" },
  { label: "Help Center", href: "/contactus" },
  { label: "Shipping Info", href: "/contactus" },
  { label: "Returns & Refunds", href: "/contactus" },
  { label: "Track Order", href: "/orders" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/PrivacyPolicy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/CookiePolicy" },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com", icon: LuFacebook },
  { label: "X", href: "https://x.com", icon: FaXTwitter },
  { label: "Instagram", href: "https://www.instagram.com", icon: LuInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: LuLinkedin },
];

const paymentMethods = [
  { label: "Visa", icon: FaCcVisa },
  { label: "Mastercard", icon: FaCcMastercard },
  { label: "PayPal", icon: FaCcPaypal },
];

const features = [
  {
    title: "Free Shipping",
    description: "On orders over 500 EGP",
    icon: FaTruck,
  },
  {
    title: "Easy Returns",
    description: "14-day return policy",
    icon: FaRotateLeft,
  },
  {
    title: "Secure Payment",
    description: "100% secure checkout",
    icon: FaShieldHalved,
  },
  {
    title: "24/7 Support",
    description: "Contact us anytime",
    icon: FaHeadset,
  },
];

export default function Footer() {
  return (
    <>
      <section className="w-full border-y border-[#dcfce7] bg-[#f0fdf4] py-6">
        <div className="mx-auto max-w-384 px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dcfce7] text-green-600 text-bold">
                    <Icon className="text-[18px]" />
                  </span>

                  <div>
                    <h4 className="text-sm leading-5 font-semibold text-[#101828]">
                      {item.title}
                    </h4>
                    <p className="text-xs leading-4 font-medium text-[#6a7282]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="w-full bg-[#101828] pt-12">
        <div className="mx-auto w-full max-w-384 px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[299px_repeat(4,1fr)] md:gap-12 xl:grid-cols-[469px_repeat(4,1fr)]">
            {/* Brand Column */}
            <div className="flex flex-col gap-6">
              <Link
                href="/"
                aria-label="FreshCart home"
                className="flex w-fit items-center rounded-lg bg-white px-4 py-2"
              >
                <Image
                  src={LOGO_URL}
                  alt="FreshCart"
                  width={165}
                  height={32}
                  className="h-8 w-auto"
                />
              </Link>

              <p className="max-w-107.5 text-sm leading-[22.75px] font-medium text-[#99a1af]">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>

              {/* Contact Info */}
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-3 text-sm leading-5 font-medium text-[#99a1af] transition-colors hover:text-white"
                >
                  <LuPhone size={14} className="text-[#22c55e]" />
                  +1 (800) 123-4567
                </a>

                <a
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-3 text-sm leading-5 font-medium text-[#99a1af] transition-colors hover:text-white"
                >
                  <LuMail size={14} className="text-[#22c55e]" />
                  support@freshcart.com
                </a>

                <div className="flex items-center gap-3 text-sm leading-5 font-medium text-[#99a1af]">
                  <LuMapPin size={14} className="text-[#22c55e]" />
                  123 Commerce Street, New York, NY 10001
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1e2939] text-[#99a1af] transition-colors hover:bg-brand hover:text-white"
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Shop Links */}
            <div className="flex flex-col gap-5">
              <h3 className="text-lg leading-7 font-semibold text-white">
                Shop
              </h3>
              <ul className="flex flex-col gap-3">
                {shopLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm leading-5 font-medium text-[#99a1af] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Account Links */}
            <div className="flex flex-col gap-5">
              <h3 className="text-lg leading-7 font-semibold text-white">
                Account
              </h3>
              <ul className="flex flex-col gap-3">
                {accountLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm leading-5 font-medium text-[#99a1af] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div className="flex flex-col gap-5">
              <h3 className="text-lg leading-7 font-semibold text-white">
                Support
              </h3>
              <ul className="flex flex-col gap-3">
                {supportLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm leading-5 font-medium text-[#99a1af] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div className="flex flex-col gap-5">
              <h3 className="text-lg leading-7 font-semibold text-white">
                Legal
              </h3>
              <ul className="flex flex-col gap-3">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm leading-5 font-medium text-[#99a1af] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 w-full border-t border-[#1e2939]">
          <div className="mx-auto flex w-full max-w-384 flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
            <p className="text-center text-sm leading-5 font-medium text-[#6a7282]">
              © 2026 FreshCart. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <span
                    key={method.label}
                    className="flex items-center gap-2 text-sm leading-5 font-medium text-[#6a7282]"
                  >
                    <Icon size={16} />
                    {method.label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
    
    
  
}
