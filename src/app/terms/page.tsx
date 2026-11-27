import Link from "next/link";
import { FaFileContract, FaBalanceScale } from "react-icons/fa";
import {
  FaUserCheck,
  FaCreditCard,
  FaTruckFast,
  FaArrowRotateLeft,
  FaHeadset,
} from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiProfileLine } from "react-icons/ri";
export default function terms() {
  return (
    <>
      <main className="flex-1">
        <div className="min-h-screen bg-[#fafbfc]">
          <section className="bg-linear-to-r from-emerald-600 via-emerald-500 to-green-500 text-white">
            <div className="mx-auto w-full max-w-7xl px-4 py-10 md:py-12">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-xs font-medium text-white/80"
              >
                <Link className="hover:text-white transition-colors" href="/">
                  Home
                </Link>
                <span aria-hidden="true" className="text-white/60">
                  /
                </span>
                <span aria-current="page" className="text-white font-semibold">
                  Terms of Service
                </span>
              </nav>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm text-white shadow-inner">
                  <FaFileContract className="text-3xl" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                    Terms of Service
                  </h1>
                  <p className="mt-1 text-sm font-medium text-emerald-100">
                    Last updated: February 2026
                  </p>
                </div>
              </div>
            </div>
          </section>
          <main className="mx-auto w-full max-w-7xl px-4 py-8 md:py-10">
            <div className="rounded-2xl border p-5 md:p-6 shadow-sm flex items-start gap-4 border-blue-200 bg-blue-50/70">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm bg-blue-600 text-white">
                <FaFileContract />
              </div>
              <div>
                <h2 className="text-base font-bold text-blue-900">
                  Terms and Conditions
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-blue-950/80">
                  Please read these Terms of Service carefully before using our
                  website. By accessing or using FreshCart, you agree to be
                  bound by these terms.
                </p>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FaFileContract />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      01
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      Acceptance of Terms
                    </h3>
                  </div>
                </div>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      By accessing or using the Service, you acknowledge that
                      you have read, understood, and agree to be bound by these
                      Terms.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      If you do not agree to these Terms, you must not access or
                      use the Service.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      We reserve the right to modify these Terms at any time,
                      and such modifications shall be effective immediately upon
                      posting.
                    </span>
                  </li>
                </ul>
              </article>
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FaUserCheck />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      02
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      User Eligibility
                    </h3>
                  </div>
                </div>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      The Service is intended for users who are at least
                      eighteen (18) years of age.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      By using the Service, you represent and warrant that you
                      are of legal age to form a binding contract.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      If you are accessing the Service on behalf of a legal
                      entity, you represent that you have the authority to bind
                      such entity.
                    </span>
                  </li>
                </ul>
              </article>
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <RiProfileLine />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      03
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      Account Registration
                    </h3>
                  </div>
                </div>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      You may be required to create an account to access certain
                      features of the Service.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      You agree to provide accurate, current, and complete
                      information during registration.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      You are solely responsible for maintaining the
                      confidentiality of your account credentials.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      You agree to notify us immediately of any unauthorized use
                      of your account.
                    </span>
                  </li>
                </ul>
              </article>
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FaCreditCard />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      04
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      Orders and Payments
                    </h3>
                  </div>
                </div>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      All orders placed through the Service are subject to
                      acceptance and availability.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      Prices are subject to change without notice prior to order
                      confirmation.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      Payment must be made in full at the time of purchase
                      through approved payment methods.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      We reserve the right to refuse or cancel any order at our
                      sole discretion.
                    </span>
                  </li>
                </ul>
              </article>
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FaTruckFast />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      05
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      Shipping and Delivery
                    </h3>
                  </div>
                </div>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      Shipping times are estimates only and are not guaranteed.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      Risk of loss and title for items purchased pass to you
                      upon delivery to the carrier.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      We are not responsible for delays caused by carriers,
                      customs, or other factors beyond our control.
                    </span>
                  </li>
                </ul>
              </article>
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FaArrowRotateLeft />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      06
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      Returns and Refunds
                    </h3>
                  </div>
                </div>
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      Our return policy allows returns within 14 days of
                      delivery for most items.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      Products must be unused and in original packaging.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-bold select-none">
                      •
                    </span>
                    <span>
                      Refunds will be processed within 5-7 business days after
                      receiving the returned item.
                    </span>
                  </li>
                </ul>
              </article>
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <FaBalanceScale />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      07
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      Limitation of Liability
                    </h3>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm leading-relaxed text-gray-600">
                    To the maximum extent permitted by applicable law, FreshCart
                    shall not be liable for any indirect, incidental, special,
                    consequential, or punitive damages, or any loss of profits
                    or revenues, whether incurred directly or indirectly.
                  </p>
                </div>
              </article>
              <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <MdEmail />
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 rounded-md px-2 py-0.5">
                      08
                    </span>
                    <h3 className="text-base font-bold text-gray-900">
                      Contact Us
                    </h3>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-sm leading-relaxed text-gray-600">
                    If you have any questions about these Terms, please contact
                    us at{" "}
                    <Link
                      href="mailto:support@freshcart.com"
                      className="font-semibold text-emerald-600 hover:text-emerald-700 underline underline-offset-2"
                    >
                      support@freshcart.com
                    </Link>
                    .
                  </p>
                </div>
              </article>
            </div>
            <div className="mt-10 rounded-2xl bg-linear-to-r from-gray-900 to-gray-800 p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-400">
                  <FaHeadset className="text-3xl" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">
                    Have questions about this policy?
                  </h3>
                  <p className="text-sm text-gray-300">
                    Our support team is here to assist you anytime.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 shadow-sm"
                  href="/contactus"
                >
                  <MdEmail />
                  Contact Support
                </Link>
                <Link
                  href="mailto:support@freshcart.com"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  Email Us
                </Link>
              </div>
            </div>
          </main>
        </div>
      </main>
    </>
  );
}
