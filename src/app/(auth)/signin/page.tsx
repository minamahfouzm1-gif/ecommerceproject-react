"use client"
import heroImage from "@/assets/images/auth-groceries.png";
import Image from "next/image";
import Link from "next/link";
import { FaGoogle } from "react-icons/fa";
import {
  FaFacebookF,
  FaArrowRightToBracket,
  FaCreditCard,
  FaTruckFast,
  FaHeadset,
} from "react-icons/fa6";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { Controller, useForm } from "react-hook-form";
import { loginSchema, loginType } from "@/schemas/auth.schema";
import { signIn } from "next-auth/react";









  













  export default function login() {
  const routerPage = useRouter();

  const form = useForm<loginType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
    mode: "all",
    reValidateMode: "onChange",
  });



  const { handleSubmit, control } = form
  
  async function mySubmit (data: loginType) {
    console.log(data);

    const response = await signIn("credentials", { ...data, redirect : false , callbackUrl:"/" });
    // const isSuccess = await userLogin(data);
    if (response?.ok) {
      toast.success("Signed in successfully! Redirecting...", {
        duration: 2000,
      });
      setTimeout(() => {
        routerPage.push("/");
      }, 3000);
    } else {
      toast.error("Signed in Usuccessfully!", { duration: 2000 });
    }
  };
  return (
    <>
      
      <main className="flex-1">
        <div className="bg-white py-10 lg:py-16">
          <div className="mx-auto grid w-full max-w-[1312px] items-center gap-12 px-4 lg:grid-cols-2">
            <div className="hidden lg:block">
              <div className="flex flex-col gap-6 text-center">
                <Image
                  alt="Fresh vegetables and fruits in a shopping cart"
                  className="h-[384px] w-full rounded-2xl object-cover shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)]"
                  src={heroImage}
                />
                <div className="flex flex-col gap-4">
                  <h2 className="text-3xl leading-9 font-bold text-[#1e2939]">
                    FreshCart - Your One-Stop Shop for Fresh Products
                  </h2>
                  <p className="text-lg leading-7 font-medium text-[#4a5565]">
                    Join thousands of happy customers who trust FreshCart for
                    their daily grocery needs
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm leading-5 font-medium text-[#6a7282]">
                    <span className="flex items-center gap-2">
                      <FaTruckFast
                        className="text-1xl text-[#16a34a]"
                        aria-hidden="true"
                      />
                      Free Delivery
                    </span>
                    <span className="flex items-center gap-2">
                      <FaCreditCard
                        className="text-1xl text-[#16a34a]"
                        aria-hidden="true"
                      />
                      Secure Payment
                    </span>
                    <span className="flex items-center gap-2">
                      <FaHeadset
                        className="text-1xl text-[#16a34a]"
                        aria-hidden="true"
                      />
                      24/7 Support
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <div className="w-full rounded-2xl bg-white shadow-[0_8px_10px_rgba(0,0,0,0.1),0_20px_25px_rgba(0,0,0,0.1)] p-8 sm:p-12">
                <div className="flex flex-col gap-8">
                  <div className="flex flex-col items-center gap-4 text-center">
                    <Link
                      className="text-3xl leading-9 font-bold text-[#16a34a] transition-opacity hover:opacity-80"
                      href="/"
                    >
                      FreshCart
                    </Link>
                    <div className="flex flex-col items-center gap-3">
                      <h1 className="text-2xl leading-8 font-bold text-[#1e2939]">
                        Welcome Back!
                      </h1>
                      <p className="text-base leading-6 font-medium text-[#4a5565]">
                        Sign in to continue your fresh shopping experience
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <button
                      type="button"
                      title="Google sign-in is not connected in this demo"
                      className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-[#e5e7eb] px-4 text-base leading-6 font-medium text-[#364153] transition-colors hover:border-[#16a34a] hover:bg-[#f0fdf4]"
                    >
                      <FaGoogle
                        className="text-[18px]"
                        aria-hidden="true"
                        style={{ color: "rgb(251, 44, 54)" }}
                      />
                      Continue with Google
                    </button>
                    <button
                      type="button"
                      title="Facebook sign-in is not connected in this demo"
                      className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-[#e5e7eb] px-4 text-base leading-6 font-medium text-[#364153] transition-colors hover:border-[#16a34a] hover:bg-[#f0fdf4]"
                    >
                      <FaFacebookF
                        className="text-[18px]"
                        aria-hidden="true"
                        style={{ color: "rgb(21, 93, 252)" }}
                      />
                      Continue with Facebook
                    </button>
                  </div>
                  <div className="relative flex items-center justify-center">
                    <span
                      className="absolute inset-x-0 top-1/2 h-px bg-[#e5e7eb]"
                      aria-hidden="true"
                    />
                    <span className="relative bg-white px-4 text-sm leading-5 font-medium text-[#6a7282]">
                      OR CONTINUE WITH EMAIL
                    </span>
                  </div>
                  <form
                    onSubmit={handleSubmit(mySubmit)}
                    className="flex flex-col gap-6"
                  >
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
                            <FieldLabel
                              className="text-1xl"
                              htmlFor="emailInput"
                            >
                              Email Address*
                            </FieldLabel>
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
                            <div className="flex justify-between">
                              <FieldLabel
                                className="text-1xl"
                                htmlFor="password"
                              >
                                Passwaord*
                              </FieldLabel>
                              <Link
                                className="font-small text-green-600 transition-colors hover:text-[#15803d]"
                                href="/forgot-password"
                              >
                                Forgot Password?
                              </Link>
                            </div>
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
                    </div>
                    <label className="flex cursor-pointer items-center gap-3 text-sm leading-5 font-medium text-[#364153]">
                      <input
                        className="h-4 w-4 cursor-pointer rounded border-[#767676] accent-brand"
                        type="checkbox"
                      />
                      Keep me signed in
                    </label>
                    <button
                      type="submit"
                      className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-base leading-6 font-semibold text-white shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#15803d] disabled:cursor-wait disabled:opacity-80"
                    >
                      <FaArrowRightToBracket
                        className=" text-[16px]"
                        aria-hidden="true"
                      />
                      Sign In
                    </button>
                    <div className="flex items-center justify-center gap-1.5 text-center text-sm font-medium text-[#6a7282]">
                      <span>Don't have an account?</span>
                      <Link
                        className="font-bold text-brand transition-colors hover:text-[#15803d] hover:underline"
                        href="/signup"
                      >
                        Sign Up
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
