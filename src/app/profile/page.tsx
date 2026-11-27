"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";

import {
  FaUser,
  FaSave,
  FaLock,
  FaKey,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import {
  FaBoxArchive,
  FaChevronRight,
  FaLocationDot,
  FaPlus,
  FaTrashCan,
  FaHouse,
  FaBriefcase,
  FaMapPin,
  FaXmark,
} from "react-icons/fa6";

import { IoSettingsSharp } from "react-icons/io5";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { Input } from "@/components/ui/input";

import {
  updateProfileSchema,
  updateProfileSchemaType,
  changePasswordSchema,
  changePasswordSchemaType,
} from "@/schemas/auth.schema";

import { updateUserProfile, changeUserPassword } from "@/actions/auth.action";

type Address = {
  id: string;
  label: "Home" | "Work" | "Other";
  city: string;
  details: string;
  phone: string;
};

type Section = "settings" | "addresses";

export default function Profile() {
  const { data: session, status, update } = useSession();

  // Active section
  const [activeSection, setActiveSection] = useState<Section>("settings");

  // Password visibility
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Loading
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  // Addresses
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showAddressModal, setShowAddressModal] = useState(false);

  const [addressLabel, setAddressLabel] = useState<"Home" | "Work" | "Other">(
    "Home",
  );

  const [addressCity, setAddressCity] = useState("");
  const [addressDetails, setAddressDetails] = useState("");
  const [addressPhone, setAddressPhone] = useState("");

  // Profile form
  const profileForm = useForm<updateProfileSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
    resolver: zodResolver(updateProfileSchema),
    mode: "all",
  });

  // Password form
  const passwordForm = useForm<changePasswordSchemaType>({
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(changePasswordSchema),
    mode: "all",
  });

  // Load user data
  useEffect(() => {
    if (session?.user) {
      profileForm.reset({
        name: session.user.name || "",
        email: session.user.email || "",
        phone: "",
      });
    }
  }, [session, profileForm]);

  // Update profile
  async function onSubmitProfile(data: updateProfileSchemaType) {
    setLoadingProfile(true);

    try {
      const result = await updateUserProfile(data);

      if (result.success) {
        toast.success(result.message, { duration: 2500 });

        await update({
          user: {
            name: data.name,
            email: data.email,
            phone: data.phone,
          },
        });
      } else {
        toast.error(result.message, { duration: 3000 });
      }
    } catch (error) {
      console.error("Update profile error:", error);
      toast.error("Something went wrong");
    } finally {
      setLoadingProfile(false);
    }
  }

  // Change password
  async function onSubmitPassword(data: changePasswordSchemaType) {
    setLoadingPassword(true);

    try {
      const result = await changeUserPassword(data);

      if (result.success) {
        if (result.token) {
          await update({
            accessToken: result.token,
          });
        }

        toast.success(result.message || "Password changed successfully");

        passwordForm.reset();
      } else {
        toast.error(result.message || "Change password failed");
      }
    } catch (error) {
      console.error("Change password error:", error);
      toast.error("Something went wrong");
    } finally {
      setLoadingPassword(false);
    }
  }

  // Add address
  function handleAddAddress(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!addressCity.trim() || !addressDetails.trim() || !addressPhone.trim()) {
      toast.error("Please fill in all address fields");
      return;
    }

    const newAddress: Address = {
      id: crypto.randomUUID(),
      label: addressLabel,
      city: addressCity.trim(),
      details: addressDetails.trim(),
      phone: addressPhone.trim(),
    };

    setAddresses((prev) => [...prev, newAddress]);

    setAddressLabel("Home");
    setAddressCity("");
    setAddressDetails("");
    setAddressPhone("");

    setShowAddressModal(false);

    toast.success("Address added successfully");
  }

  // Delete address
  function handleDeleteAddress(id: string) {
    setAddresses((prev) => prev.filter((address) => address.id !== id));

    toast.success("Address deleted successfully");
  }

  // Close modal
  function closeAddressModal() {
    setShowAddressModal(false);
    setAddressLabel("Home");
    setAddressCity("");
    setAddressDetails("");
    setAddressPhone("");
  }

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
      </div>
    );
  }

  const sidebarItemClass = (active: boolean) =>
    `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors ${
      active ? "bg-[#f0fdf4]" : "hover:bg-[#f9fafb]"
    }`;

  const iconClass = (active: boolean) =>
    `flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
      active ? "bg-[#22c55e] text-white" : "bg-[#f3f4f6] text-[#4a5565]"
    }`;

  const textClass = (active: boolean) =>
    `flex-1 text-base leading-6 font-medium ${
      active ? "text-[#15803d]" : "text-[#4a5565]"
    }`;

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <main className="flex-1">
        <div className="flex min-h-screen flex-col items-center gap-8 bg-[#f9fafb] pb-10">
          {/* Header */}
          <div className="w-full bg-linear-to-br from-[#16a34a] via-[#22c55e] to-[#4ade80]">
            <div className="mx-auto flex w-full max-w-[1536px] flex-col gap-6 px-4 py-12">
              <nav className="flex items-center gap-2 text-sm leading-5 font-medium text-white">
                <Link
                  className="transition-colors hover:text-white/80"
                  href="/"
                >
                  Home
                </Link>

                <span aria-hidden="true">/</span>
                <span>My Account</span>
              </nav>

              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/95 shadow-[0_8px_25px_rgba(0,0,0,0.15)]">
                  <FaUser className="text-[26px] text-[#16a34a]" />
                </div>

                <div className="flex flex-col gap-1">
                  <h1 className="text-3xl leading-9 font-bold text-white">
                    My Account
                  </h1>

                  <p className="text-base leading-6 font-medium text-white">
                    Manage your addresses and account settings
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <div className="mx-auto flex w-full max-w-[1536px] flex-col gap-8 px-4 lg:flex-row">
            {/* Sidebar */}
            <aside className="w-full shrink-0 lg:w-72">
              <nav className="overflow-hidden rounded-2xl border border-[#f3f4f6] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.06)]">
                <div className="border-b border-[#f3f4f6] p-4">
                  <h2 className="text-base leading-6 font-bold text-[#101828]">
                    My Account
                  </h2>
                </div>

                <ul className="flex flex-col p-2">
                  {/* My Orders */}
                  <li>
                    <Link href="/orders" className={sidebarItemClass(false)}>
                      <span className={iconClass(false)}>
                        <FaBoxArchive className="text-[14px]" />
                      </span>

                      <span className={textClass(false)}>My Orders</span>

                      <FaChevronRight className="text-[10px] text-[#99a1af]" />
                    </Link>
                  </li>

                  {/* My Addresses */}
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveSection("addresses")}
                      className={sidebarItemClass(
                        activeSection === "addresses",
                      )}
                    >
                      <span
                        className={iconClass(activeSection === "addresses")}
                      >
                        <FaLocationDot className="text-[14px]" />
                      </span>

                      <span
                        className={textClass(activeSection === "addresses")}
                      >
                        My Addresses
                      </span>

                      <FaChevronRight
                        className={`text-[10px] ${
                          activeSection === "addresses"
                            ? "text-[#22c55e]"
                            : "text-[#99a1af]"
                        }`}
                      />
                    </button>
                  </li>

                  {/* Settings */}
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveSection("settings")}
                      className={sidebarItemClass(activeSection === "settings")}
                    >
                      <span className={iconClass(activeSection === "settings")}>
                        <IoSettingsSharp className="text-[14px]" />
                      </span>

                      <span className={textClass(activeSection === "settings")}>
                        Settings
                      </span>

                      <FaChevronRight
                        className={`text-[10px] ${
                          activeSection === "settings"
                            ? "text-[#22c55e]"
                            : "text-[#99a1af]"
                        }`}
                      />
                    </button>
                  </li>
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="min-w-0 flex-1">
              {/* ================= SETTINGS ================= */}
              {activeSection === "settings" && (
                <div className="flex flex-col gap-6">
                  {/* Profile Information */}
                  <section className="overflow-hidden rounded-3xl border border-[#f3f4f6] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.06)]">
                    <div className="flex flex-col gap-6 p-6 md:p-8">
                      <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#dcfce7] text-green-600">
                          <FaUser className="text-[22px]" />
                        </span>

                        <div>
                          <h2 className="text-base leading-6 font-bold text-[#101828]">
                            Profile Information
                          </h2>

                          <p className="text-sm leading-5 font-medium text-[#6a7282]">
                            Update your personal details
                          </p>
                        </div>
                      </div>

                      <form
                        onSubmit={profileForm.handleSubmit(onSubmitProfile)}
                        className="flex flex-col gap-5"
                      >
                        {/* Name */}
                        <Controller
                          name="name"
                          control={profileForm.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel htmlFor="profile-name">
                                Full Name
                              </FieldLabel>

                              <Input
                                {...field}
                                id="profile-name"
                                className="h-[50px]"
                                placeholder="Enter your full name"
                              />

                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        {/* Email */}
                        <Controller
                          name="email"
                          control={profileForm.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel htmlFor="profile-email">
                                Email Address
                              </FieldLabel>

                              <Input
                                {...field}
                                id="profile-email"
                                type="email"
                                className="h-[50px]"
                                placeholder="Enter your email"
                              />

                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        {/* Phone */}
                        <Controller
                          name="phone"
                          control={profileForm.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel htmlFor="profile-phone">
                                Phone Number
                              </FieldLabel>

                              <Input
                                {...field}
                                id="profile-phone"
                                type="tel"
                                className="h-[50px]"
                                placeholder="01xxxxxxxxx"
                              />

                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        <div className="flex flex-wrap items-center gap-4 pt-1">
                          <button
                            type="submit"
                            disabled={loadingProfile}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-[0_4px_6px_rgba(22,163,74,0.25)] transition-colors hover:bg-[#15803d] disabled:cursor-wait disabled:opacity-75"
                          >
                            <FaSave className="text-[14px]" />
                            {loadingProfile ? "Saving..." : "Save Changes"}
                          </button>
                        </div>
                      </form>
                    </div>
                  </section>

                  {/* Change Password */}
                  <section className="rounded-3xl border border-[#f3f4f6] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.06)]">
                    <div className="flex flex-col gap-6 p-6 md:p-8">
                      <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#fef3c6] text-[#e17100]">
                          <FaLock className="text-[22px]" />
                        </span>

                        <div>
                          <h3 className="text-base leading-6 font-bold text-[#101828]">
                            Change Password
                          </h3>

                          <p className="text-sm leading-5 font-medium text-[#6a7282]">
                            Update your account password
                          </p>
                        </div>
                      </div>

                      <form
                        onSubmit={passwordForm.handleSubmit(onSubmitPassword)}
                        className="flex flex-col gap-5"
                      >
                        {/* Current Password */}
                        <Controller
                          name="currentPassword"
                          control={passwordForm.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel htmlFor="current-password">
                                Current Password
                              </FieldLabel>

                              <div className="relative">
                                <Input
                                  {...field}
                                  id="current-password"
                                  type={showCurrent ? "text" : "password"}
                                  className="h-[50px] pr-12"
                                  placeholder="Enter your current password"
                                />

                                <button
                                  type="button"
                                  onClick={() => setShowCurrent(!showCurrent)}
                                  className="absolute top-1/2 right-4 -translate-y-1/2 text-[#99a1af] hover:text-[#4a5565]"
                                >
                                  {showCurrent ? <FaEyeSlash /> : <FaEye />}
                                </button>
                              </div>

                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        {/* New Password */}
                        <Controller
                          name="password"
                          control={passwordForm.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel htmlFor="new-password">
                                New Password
                              </FieldLabel>

                              <div className="relative">
                                <Input
                                  {...field}
                                  id="new-password"
                                  type={showNew ? "text" : "password"}
                                  className="h-[50px] pr-12"
                                  placeholder="Enter your new password"
                                />

                                <button
                                  type="button"
                                  onClick={() => setShowNew(!showNew)}
                                  className="absolute top-1/2 right-4 -translate-y-1/2 text-[#99a1af] hover:text-[#4a5565]"
                                >
                                  {showNew ? <FaEyeSlash /> : <FaEye />}
                                </button>
                              </div>

                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        {/* Confirm Password */}
                        <Controller
                          name="rePassword"
                          control={passwordForm.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel htmlFor="confirm-password">
                                Confirm New Password
                              </FieldLabel>

                              <div className="relative">
                                <Input
                                  {...field}
                                  id="confirm-password"
                                  type={showConfirm ? "text" : "password"}
                                  className="h-[50px] pr-12"
                                  placeholder="Confirm your new password"
                                />

                                <button
                                  type="button"
                                  onClick={() => setShowConfirm(!showConfirm)}
                                  className="absolute top-1/2 right-4 -translate-y-1/2 text-[#99a1af] hover:text-[#4a5565]"
                                >
                                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                                </button>
                              </div>

                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        <div className="flex flex-wrap items-center gap-4">
                          <button
                            type="submit"
                            disabled={loadingPassword}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#e17100] px-6 py-3 text-base font-semibold text-white shadow-[0_4px_6px_rgba(225,113,0,0.25)] transition-colors hover:bg-[#c25f00] disabled:cursor-wait disabled:opacity-75"
                          >
                            <FaKey className="text-[14px]" />
                            {loadingPassword
                              ? "Changing..."
                              : "Change Password"}
                          </button>
                        </div>
                      </form>
                    </div>
                  </section>
                </div>
              )}

              {/* ================= ADDRESSES ================= */}
              {activeSection === "addresses" && (
                <div className="flex flex-col gap-6">
                  {/* Addresses Header */}
                  <section className="rounded-3xl border border-[#f3f4f6] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.06)] md:p-8">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="text-xl font-bold text-[#101828]">
                          My Addresses
                        </h2>

                        <p className="mt-2 text-sm text-[#6a7282]">
                          Manage your saved delivery addresses for faster
                          checkout
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowAddressModal(true)}
                        className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                      >
                        <FaPlus />
                        Add Address
                      </button>
                    </div>
                  </section>

                  {/* Empty State */}
                  {addresses.length === 0 && (
                    <section className="flex flex-col items-center justify-center rounded-3xl border border-[#f3f4f6] bg-white px-6 py-16 text-center shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.06)]">
                      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f0fdf4]">
                        <FaLocationDot className="text-3xl text-green-600" />
                      </div>

                      <h3 className="text-lg font-bold text-[#101828]">
                        No saved addresses yet
                      </h3>

                      <p className="mt-2 max-w-md text-sm leading-6 text-[#6a7282]">
                        Add a delivery address so we know where to ship your
                        orders.
                      </p>

                      <button
                        type="button"
                        onClick={() => setShowAddressModal(true)}
                        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                      >
                        <FaPlus />
                        Add Your First Address
                      </button>
                    </section>
                  )}

                  {/* Addresses List */}
                  {addresses.length > 0 && (
                    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                      {addresses.map((address) => (
                        <section
                          key={address.id}
                          className="rounded-3xl border border-[#f3f4f6] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.06)]"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#dcfce7] text-green-600">
                                {address.label === "Home" ? (
                                  <FaHouse />
                                ) : address.label === "Work" ? (
                                  <FaBriefcase />
                                ) : (
                                  <FaMapPin />
                                )}
                              </span>

                              <div>
                                <h3 className="font-bold text-[#101828]">
                                  {address.label}
                                </h3>

                                <span className="mt-1 inline-block rounded-full bg-[#f0fdf4] px-3 py-1 text-xs font-medium text-green-700">
                                  {address.city}
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteAddress(address.id)}
                              aria-label="Delete address"
                              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-red-500 transition-colors hover:bg-red-50"
                            >
                              <FaTrashCan />
                            </button>
                          </div>

                          <div className="mt-5 space-y-3 border-t border-[#f3f4f6] pt-5">
                            <div className="flex items-start gap-3 text-sm text-[#4a5565]">
                              <FaLocationDot className="mt-1 shrink-0 text-green-600" />
                              <p>{address.details}</p>
                            </div>

                            <div className="flex items-center gap-3 text-sm text-[#4a5565]">
                              <span className="font-semibold text-[#101828]">
                                Phone:
                              </span>
                              <p>{address.phone}</p>
                            </div>
                          </div>
                        </section>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* ================= ADD ADDRESS MODAL ================= */}
      {showAddressModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6"
          onClick={closeAddressModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-[#101828]">
                  Add New Delivery Address
                </h2>

                <p className="mt-1 text-sm text-[#6a7282]">
                  Enter your delivery address details
                </p>
              </div>

              <button
                type="button"
                onClick={closeAddressModal}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f3f4f6] text-[#4a5565] transition-colors hover:bg-[#e5e7eb]"
              >
                <FaXmark />
              </button>
            </div>

            <form onSubmit={handleAddAddress} className="flex flex-col gap-5">
              {/* Address Label */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#101828]">
                  Address Label
                </label>

                <div className="grid grid-cols-3 gap-3">
                  {(["Home", "Work", "Other"] as const).map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setAddressLabel(label)}
                      className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                        addressLabel === label
                          ? "border-green-500 bg-[#f0fdf4] text-green-700"
                          : "border-[#e5e7eb] text-[#4a5565] hover:bg-[#f9fafb]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* City */}
              <div>
                <label
                  htmlFor="address-city"
                  className="mb-2 block text-sm font-semibold text-[#101828]"
                >
                  City
                </label>

                <Input
                  id="address-city"
                  value={addressCity}
                  onChange={(e) => setAddressCity(e.target.value)}
                  placeholder="Enter your city"
                  className="h-[50px]"
                  required
                />
              </div>

              {/* Address Details */}
              <div>
                <label
                  htmlFor="address-details"
                  className="mb-2 block text-sm font-semibold text-[#101828]"
                >
                  Street Address
                </label>

                <textarea
                  id="address-details"
                  value={addressDetails}
                  onChange={(e) => setAddressDetails(e.target.value)}
                  placeholder="Building, street, apartment..."
                  rows={3}
                  required
                  className="w-full resize-none rounded-xl border border-[#e5e7eb] px-4 py-3 text-sm text-[#101828] outline-none transition-colors placeholder:text-[#99a1af] focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="address-phone"
                  className="mb-2 block text-sm font-semibold text-[#101828]"
                >
                  Phone Number
                </label>

                <Input
                  id="address-phone"
                  type="tel"
                  inputMode="numeric"
                  value={addressPhone}
                  onChange={(e) => {
                    const value = e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 11);
                    setAddressPhone(value);
                  }}
                  placeholder="01XXXXXXXXX"
                  pattern="01[0125][0-9]{8}"
                  minLength={11}
                  maxLength={11}
                  title="Phone number must be 11 digits and start with 010, 011, 012, or 015"
                  className="h-[50px]"
                  required
                />
              </div>

              {/* Actions */}
              <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeAddressModal}
                  className="cursor-pointer rounded-xl border border-[#e5e7eb] px-6 py-3 text-sm font-semibold text-[#4a5565] transition-colors hover:bg-[#f9fafb]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
                >
                  <FaPlus />
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
