"use client"
import heroImage from "@/assets/images/reviewer.png";
import { useForm, Controller, useWatch } from "react-hook-form";
import { FaLeaf, FaShieldAlt, FaStar, FaGoogle } from "react-icons/fa";
import { FaTruckFast, FaFacebookF } from "react-icons/fa6";
import { IoPersonAdd } from "react-icons/io5";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { mySchema, mySchemaType } from "@/schemas/auth.schema";
import { userSignUp } from "@/actions/auth.action";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";
import Image from "next/image";






export default function signUp() {

  const routerPage = useRouter();

  const form = useForm<mySchemaType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      acceptTerms: false,
    },
    resolver: zodResolver(mySchema),
    mode: "all",
    reValidateMode: "onChange",
  });

  const passwordValue = useWatch({
    control: form.control,
    name: "password",
  });

  const passwordStrength = [
    /[a-z]/.test(passwordValue || ""),
    /[A-Z]/.test(passwordValue || ""),
    /[0-9]/.test(passwordValue || ""),
    /[^A-Za-z0-9\s]/.test(passwordValue || ""),
    (passwordValue || "").length >= 8 && (passwordValue || "").length <= 16,
  ].filter(Boolean).length;

  const strengthLabel =
    passwordStrength <= 2
      ? "Weak"
      : passwordStrength <= 4
        ? "Medium"
        : "Strong";

  const strengthColor =
    passwordStrength <= 2
      ? "#ef4444"
      : passwordStrength <= 4
        ? "#f59e0b"
        : "#16a34a";

  const { handleSubmit, control } = form
  
  async function mySubmit(data: mySchemaType) {
    
    console.log(data);
    const isSuccess = await userSignUp(data)
    if (isSuccess) {
      toast.success("Account created successfully! Redirecting to sign in..." , {duration:2000})
      setTimeout(() => {
        routerPage.push("/signin");
      }, 3000);
      
    }
    else {
      toast.error("Account already exists! Please sign in or use anthoer email." , {duration:2000})
    }
  };

 

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <main className="flex-1">
        <div className="bg-white py-10 lg:py-16">
          <div className="mx-auto grid w-full max-w-[1312px] items-center gap-12 px-4 lg:grid-cols-2">
            <div className="block">
              <div className="flex flex-col gap-2">
                <h1 className="text-4xl leading-10 font-bold text-[#364153]">
                  Welcome to FreshCart
                </h1>
                <p className="text-xl leading-7 font-medium text-[#364153]">
                  Join thousands of happy customers who enjoy fresh groceries
                  delivered right to their doorstep.
                </p>
                <ul className="flex flex-col gap-6 py-6">
                  <li className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#bbf7d0]">
                      <FaLeaf className="text-green-800 text-2xl" />
                    </span>
                    <div>
                      <h2 className="text-lg leading-7 font-semibold text-[#364153]">
                        Premium Quality
                      </h2>
                      <p className="text-base leading-6 font-medium text-[#4a5565]">
                        Premium quality products sourced from trusted suppliers.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#bbf7d0]">
                      <FaTruckFast className="text-green-800 text-2xl" />
                    </span>
                    <div>
                      <h2 className="text-lg leading-7 font-semibold text-[#364153]">
                        Fast Delivery
                      </h2>
                      <p className="text-base leading-6 font-medium text-[#4a5565]">
                        Same-day delivery available in most areas
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#bbf7d0]">
                      <FaShieldAlt className="text-green-800 text-2xl" />
                    </span>
                    <div>
                      <h2 className="text-lg leading-7 font-semibold text-[#364153]">
                        Secure Shopping
                      </h2>
                      <p className="text-base leading-6 font-medium text-[#4a5565]">
                        Your data and payments are completely secure
                      </p>
                    </div>
                  </li>
                </ul>
                <div className="rounded-md bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.06)]">
                  <div className="flex items-center gap-4">
                    <Image
                      alt="Sarah Johnson"
                      className="h-[48] w-[48] rounded-full object-cover"
                      src={heroImage}
                    />
                    <div>
                      <h3 className="text-base leading-6 font-medium text-[#364153]">
                        Sarah Johnson
                      </h3>
                      <div className="flex items-center gap-1 pt-1 text-amber-300">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-6 font-medium text-[#4a5565] italic">
                    “FreshCart has transformed my shopping experience. The
                    quality of the products is outstanding, and the delivery is
                    always on time. Highly recommend!”
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full">
              <div className="w-full rounded-2xl bg-white px-6 py-10 shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)] sm:px-6">
                <div className="flex flex-col gap-2">
                  <h2 className="text-center text-3xl leading-9 font-semibold text-[#364153]">
                    Create Your Account
                  </h2>
                  <p className="text-center text-base leading-6 font-medium text-[#364153]">
                    Start your fresh journey with us today
                  </p>
                </div>
                <div className="py-8">
                  <div className="flex flex-col justify-center gap-2 sm:flex-row">
                    <button
                      type="button"
                      title="Google sign-up is not connected in this demo"
                      className="flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#d1d5dc] px-4 text-base leading-6 font-semibold text-[#101828] transition-colors hover:border-[#16a34a] hover:bg-[#f0fdf4]"
                    >
                      <FaGoogle className="text-red-600" />
                      Google
                    </button>
                    <button
                      type="button"
                      title="Facebook sign-up is not connected in this demo"
                      className="flex h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#d1d5dc] px-4 text-base leading-6 font-semibold text-[#101828] transition-colors hover:border-[#16a34a] hover:bg-[#f0fdf4]"
                    >
                      <FaFacebookF className="text-blue-600" />
                      Facebook
                    </button>
                  </div>
                </div>
                <div className="flex items-center" aria-hidden="true">
                  <span className="h-px flex-1 bg-[#d1d5dc]" />
                  <span className="bg-white px-4 text-base leading-6 font-medium text-[#364153]">
                    or
                  </span>
                  <span className="h-px flex-1 bg-[#d1d5dc]" />
                </div>
                <div className="py-2">
                  <form
                    onSubmit={handleSubmit(mySubmit)}
                    className="flex flex-col gap-6"
                  >
                    <div
                      role="group"
                      data-slot="field"
                      data-orientation="vertical"
                      className=" group/field flex w-full gap-2 data-[invalid=true]:text-destructive flex-col *:w-full [&>.sr-only]:w-auto"
                      data-invalid="false"
                    >
                      <Controller
                        name="name"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="nameInput">Name*</FieldLabel>
                            <Input
                              className="h-[45px]"
                              {...field}
                              id="nameInput"
                              type="text"
                              aria-invalid={fieldState.invalid}
                              placeholder="Enter your name..."
                              autoComplete="off"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>
                    <div
                      role="group"
                      data-slot="field"
                      data-orientation="vertical"
                      className="group/field flex w-full gap-2 data-[invalid=true]:text-destructive flex-col *:w-full [&>.sr-only]:w-auto"
                      data-invalid="false"
                    >
                      <Controller
                        name="email"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="emailInput">Email*</FieldLabel>
                            <Input
                              className="h-[45px]"
                              {...field}
                              id="emailInput"
                              type="email"
                              aria-invalid={fieldState.invalid}
                              placeholder="Enter your email..."
                              autoComplete="off"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>
                    <div
                      role="group"
                      data-slot="field"
                      data-orientation="vertical"
                      className="group/field flex w-full gap-2 data-[invalid=true]:text-destructive flex-col *:w-full [&>.sr-only]:w-auto"
                      data-invalid="false"
                    >
                      <Controller
                        name="password"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="password">
                              Passwaord*
                            </FieldLabel>
                            <Input
                              className="h-[45px]"
                              {...field}
                              id="password"
                              type="password"
                              aria-invalid={fieldState.invalid}
                              placeholder="Create a strong passwaord..."
                              autoComplete="off"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <div className="mt-1 flex items-center gap-2">
                        <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#e5e7eb]">
                          <span
                            className="block h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${passwordStrength * 20}%`,
                              backgroundColor: strengthColor,
                            }}
                          />
                        </span>

                        <span
                          className="w-16 text-right text-xs font-medium"
                          style={{ color: strengthColor }}
                        >
                          {strengthLabel}
                        </span>
                      </div>
                      <p className="text-xs leading-4 font-medium text-[#6a7282]">
                        Must be at least 8 characters with numbers and symbols
                      </p>
                    </div>
                    <div
                      role="group"
                      data-slot="field"
                      data-orientation="vertical"
                      className="group/field flex w-full gap-2 data-[invalid=true]:text-destructive flex-col *:w-full [&>.sr-only]:w-auto"
                      data-invalid="false"
                    >
                      <Controller
                        name="rePassword"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="rePassword">
                              Confirm Password*
                            </FieldLabel>
                            <Input
                              className="h-[45px]"
                              {...field}
                              id="rePassword"
                              type="password"
                              aria-invalid={fieldState.invalid}
                              placeholder="Confirm your password..."
                              autoComplete="off"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>
                    <div
                      role="group"
                      data-slot="field"
                      data-orientation="vertical"
                      className="group/field flex w-full gap-2 data-[invalid=true]:text-destructive flex-col *:w-full [&>.sr-only]:w-auto"
                      data-invalid="false"
                    >
                      <Controller
                        name="phone"
                        control={control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="phoneInput">
                              Phone Number*
                            </FieldLabel>
                            <Input
                              className="h-[45px]"
                              {...field}
                              id="phoneInput"
                              type="tel"
                              aria-invalid={fieldState.invalid}
                              placeholder="Enter your phone number..."
                              autoComplete="off"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </div>
                    <div
                      role="group"
                      data-slot="field"
                      data-orientation="vertical"
                      className="group/field flex w-full gap-2 data-[invalid=true]:text-destructive flex-col *:w-full [&>.sr-only]:w-auto"
                      data-invalid="false"
                    >
                      <Controller
                        name="acceptTerms"
                        control={control}
                        render={({ field, fieldState }) => (
                          <div className="flex flex-col gap-2">
                            <label className="flex cursor-pointer items-start gap-2">
                              <input
                                type="checkbox"
                                checked={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded accent-green-600"
                              />

                              <span className="text-base font-medium text-[#364153]">
                                I agree to the{" "}
                                <Link
                                  href="/terms"
                                  className="text-green-600 underline-offset-2 hover:underline"
                                >
                                  Terms of Service
                                </Link>{" "}
                                and{" "}
                                <Link
                                  href="/privacy"
                                  className="text-green-600 underline-offset-2 hover:underline"
                                >
                                  Privacy Policy
                                </Link>{" "}
                                *
                              </span>
                            </label>

                            {fieldState.error && (
                              <p className="text-sm text-red-500">
                                {fieldState.error.message}
                              </p>
                            )}
                          </div>
                        )}
                      />
                    </div>
                    <button
                      type="submit"
                      className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-4 text-base leading-6 font-semibold text-white transition-colors bg-green-600 hover:bg-[#15803d] disabled:cursor-wait disabled:opacity-80"
                    >
                      <IoPersonAdd />
                      Create My Account
                    </button>
                    <div className="flex items-center justify-center gap-1.5 text-center text-sm font-medium text-[#6a7282]">
                      <span>Already have an account?</span>
                      <Link
                        className="font-bold text-green-600 transition-colors hover:text-[#15803d] hover:underline"
                        href="/signin"
                      >
                        Sign In
                      </Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
