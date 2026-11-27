"use client"
import Link from "next/link";
import { useForm} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactSchemaType } from "@/schemas/contact.schema";
import { useState } from "react";


import {
  FaHeadset,
  FaLocationDot,
  FaXTwitter,
  FaLinkedin,
  FaRegCircleQuestion,
} from "react-icons/fa6";
import {
  FaPhoneAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaCheckCircle,
  FaLongArrowAltRight,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { BsFillSendFill } from "react-icons/bs";


export default function contactus() {

const [showSuccess, setShowSuccess] = useState(false);
const [isSending, setIsSending] = useState(false);

const form = useForm<ContactSchemaType>({
  defaultValues: {
    fullName: "",
    email: "",
    subject: "",
    message: "",
  },
  resolver: zodResolver(contactSchema),
  mode: "all",
});

const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = form;

function onSubmit(data: ContactSchemaType) {
  setIsSending(true);

  console.log(data);

  setShowSuccess(true);

  reset();
  setIsSending(false);

  setTimeout(() => {
    setShowSuccess(false);
  }, 5000);
}


  return (
    <>
      <main className="flex-1">
        <div className="min-h-screen bg-[#F9FAFB]">
          <section className="w-full bg-[#16A34A] text-white py-10 sm:py-14">
            <div className="w-[92%] lg:w-[80%] mx-auto px-4 sm:px-6">
              <nav className="flex items-center gap-1.5 text-xs text-white/80 font-medium mb-4">
                <Link className="hover:text-white transition-colors" href="/">
                  Home
                </Link>
                <span>/</span>
                <span className="text-white font-semibold">Contact Us</span>
              </nav>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shrink-0 shadow-xs">
                  <FaHeadset className="text-3xl" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                    Contact Us
                  </h1>
                  <p className="text-xs sm:text-sm text-white/90 mt-1 font-medium">
                    We'd love to hear from you. Get in touch with our team.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <main className="w-[92%] lg:w-[80%] mx-auto px-4 sm:px-6 py-10 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F8EE] flex items-center justify-center shrink-0">
                    <FaPhoneAlt className=" text-[#16A34A] text-sm" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#101828]">Phone</h3>
                    <p className="text-xs text-[#6A7282] mt-0.5">
                      Mon-Fri from 8am to 6pm
                    </p>
                    <Link
                      href="tel:+18001234567"
                      className="text-xs sm:text-sm font-semibold text-[#16A34A] hover:underline mt-1 block"
                    >
                      +1 (800) 123-4567
                    </Link>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F8EE] flex items-center justify-center shrink-0">
                    <MdEmail className=" text-[#16A34A] text-sm" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#101828]">Email</h3>
                    <p className="text-xs text-[#6A7282] mt-0.5">
                      We'll respond within 24 hours
                    </p>
                    <Link
                      href="mailto:support@freshcart.com"
                      className="text-xs sm:text-sm font-semibold text-[#16A34A] hover:underline mt-1 block"
                    >
                      support@freshcart.com
                    </Link>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F8EE] flex items-center justify-center shrink-0">
                    <FaLocationDot className=" text-[#16A34A] text-sm" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#101828]">Office</h3>
                    <address className="text-xs text-[#6A7282] not-italic mt-1 leading-relaxed">
                      123 Commerce Street
                      <br />
                      New York, NY 10001
                      <br />
                      United States
                    </address>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F8EE] flex items-center justify-center shrink-0">
                    <FaClock className=" text-[#16A34A] text-sm" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#101828]">
                      Business Hours
                    </h3>
                    <p className="text-xs text-[#6A7282] mt-1 leading-relaxed">
                      Monday - Friday: 8am - 6pm
                      <br />
                      Saturday: 9am - 4pm
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-xs">
                  <h3 className="text-sm font-bold text-[#101828] mb-3">
                    Follow Us
                  </h3>
                  <div className="flex items-center gap-3">
                    <Link
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full bg-[#F3F4F6] text-[#475467] hover:bg-[#E8F8EE] hover:text-[#16A34A] flex items-center justify-center transition-colors shadow-xs"
                      aria-label="Facebook"
                    >
                      <FaFacebookF className="text-sm" />
                    </Link>
                    <Link
                      href="https://twitter.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full bg-[#F3F4F6] text-[#475467] hover:bg-[#E8F8EE] hover:text-[#16A34A] flex items-center justify-center transition-colors shadow-xs"
                      aria-label="Twitter"
                    >
                      <FaXTwitter className="text-sm" />
                    </Link>
                    <Link
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full bg-[#F3F4F6] text-[#475467] hover:bg-[#E8F8EE] hover:text-[#16A34A] flex items-center justify-center transition-colors shadow-xs"
                      aria-label="Instagram"
                    >
                      <FaInstagram className="text-base" />
                    </Link>
                    <Link
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-full bg-[#F3F4F6] text-[#475467] hover:bg-[#E8F8EE] hover:text-[#16A34A] flex items-center justify-center transition-colors shadow-xs"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedin className="text-sm" />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-xs">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-9 h-9 rounded-xl bg-[#E8F8EE] flex items-center justify-center shrink-0">
                      <FaHeadset className="text-[#16A34A] text-2xl" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-[#101828]">
                        Send us a Message
                      </h2>
                      <p className="text-xs text-[#6A7282] mt-0.5">
                        Fill out the form and we'll get back to you
                      </p>
                    </div>
                  </div>
                  {showSuccess && (
                    <div className="mb-6 p-4 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D] flex items-start gap-3 animate-in fade-in">
                      <FaCheckCircle />
                      <div>
                        <strong className="block text-sm font-bold">
                          Message sent successfully!
                        </strong>
                        <span className="text-xs">
                          Thank you for contacting us. We will respond within 24
                          hours.
                        </span>
                      </div>
                    </div>
                  )}
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold text-[#344054] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="fullName"
                          {...register("fullName")}
                          placeholder="John Doe"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#101828] focus:outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20 bg-white"
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-500 mt-1">
                            {errors.fullName.message}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold text-[#344054] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register("email")}
                          placeholder="john@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#101828] focus:outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20 bg-white"
                        />
                        {errors.email && (
                          <p className="text-xs text-red-500 mt-1">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-semibold text-[#344054] mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="subject"
                        {...register("subject")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#101828] bg-white focus:outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20"
                      >
                        <option value="">Select a subject</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Order Support">Order Support</option>
                        <option value="Shipping Question">
                          Shipping Question
                        </option>
                        <option value="Returns & Refunds">
                          Returns & Refunds
                        </option>
                        <option value="Product Information">
                          Product Information
                        </option>
                        <option value="Feedback & Suggestions">
                          Feedback & Suggestions
                        </option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.subject && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold text-[#344054] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        {...register("message")}
                        placeholder="How can we help you?"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#101828] resize-y focus:outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20 bg-white"
                      />
                      {errors.message && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSending}
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-all cursor-pointer active:scale-95 disabled:opacity-50"
                      >
                        <BsFillSendFill className="text-xs" />
                        <span>Send Message</span>
                      </button>
                    </div>
                  </form>
                </div>
                <div className="bg-[#F0FDF4] rounded-2xl border border-[#DCFCE7] p-5 sm:p-6 flex items-start gap-4 shadow-xs">
                  <div className="w-8 h-8 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                    <FaRegCircleQuestion className="text-base" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#101828]">
                      Looking for quick answers?
                    </h3>
                    <p className="text-xs text-[#475467] mt-1 leading-relaxed">
                      Check out our Help Center for frequently asked questions
                      about orders, shipping, returns, and more.
                    </p>
                    <a
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#16A34A] hover:underline mt-2.5"
                      href="/contactus"
                    >
                      <span>Visit Help Center</span>
                      <FaLongArrowAltRight className="text-[11px]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </main>
    </>
  );
}
