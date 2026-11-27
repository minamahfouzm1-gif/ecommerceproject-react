"use client";

import Link from "next/link";
import { IoIosSend } from "react-icons/io";
import { MdEmail, MdMarkEmailRead } from "react-icons/md";
import {
  FaShieldAlt,
  FaLock,
  FaArrowLeft,
  FaCheckCircle,
  FaEye,
  FaEyeSlash,
  FaKeyboard,
} from "react-icons/fa";
import { FaArrowRightToBracket } from "react-icons/fa6";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import { Controller, useForm } from "react-hook-form";
import { useState } from "react";
import {
  forgotPasswordSchema,
  ForgotPasswordType,
  verifyResetCodeSchema,
  VerifyResetCodeType,
  resetPasswordSchema,
  ResetPasswordType,
} from "@/schemas/auth.schema";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  // step 1 = email, 2 = check inbox, 3 = enter code, 4 = new password, 5 = success
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ========== Forms ==========
  const emailForm = useForm<ForgotPasswordType>({
    defaultValues: { email: "" },
    resolver: zodResolver(forgotPasswordSchema),
    mode: "all",
  });

  const codeForm = useForm<VerifyResetCodeType>({
    defaultValues: { resetCode: "" },
    resolver: zodResolver(verifyResetCodeSchema),
    mode: "all",
  });

  const passwordForm = useForm<ResetPasswordType>({
    defaultValues: { newPassword: "", confirmPassword: "" },
    resolver: zodResolver(resetPasswordSchema),
    mode: "all",
  });

  // ========== Step 1: Send Reset Code ==========
  async function handleEmailSubmit(data: ForgotPasswordType) {
    setIsLoading(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.email }),
        },
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error("There is no user registered with this email address", {
          duration: 3000,
          position: "top-right",
        });
        return;
      }

      setEmail(data.email);
      toast.success("Reset code has been sent to your email", {
        duration: 3000,
        position: "top-right",
      });
      setStep(2); // Check your inbox
    } catch (error) {
      toast.error("Something went wrong. Please try again.", {
        duration: 3000,
        position: "top-right",
      });
    } finally {
      setIsLoading(false);
    }
  }

  // ========== Resend Code ==========
  async function handleResendCode() {
    if (!email || isResending) return;

    setIsResending(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message || "Failed to resend code", {
          duration: 3000,
          position: "top-right",
        });
        return;
      }

      toast.success("A new reset code has been sent to your email", {
        duration: 3000,
        position: "top-right",
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.", {
        duration: 3000,
        position: "top-right",
      });
    } finally {
      setIsResending(false);
    }
  }

  // ========== Step 3: Verify Code ==========
  async function handleCodeSubmit(data: VerifyResetCodeType) {
    setIsLoading(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ resetCode: data.resetCode }),
        },
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error("Invalid reset code. Please try again.", {
          duration: 3000,
          position: "top-right",
        });
        return;
      }

      toast.success("Code verified successfully!", {
        duration: 2000,
        position: "top-right",
      });
      setStep(4);
    } catch (error) {
      toast.error("Something went wrong. Please try again.", {
        duration: 3000,
        position: "top-right",
      });
    } finally {
      setIsLoading(false);
    }
  }

  // ========== Step 4: Reset Password ==========
  async function handlePasswordSubmit(data: ResetPasswordType) {
    setIsLoading(true);
    try {
      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: email,
            newPassword: data.newPassword,
          }),
        },
      );

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message || "Failed to reset password", {
          duration: 3000,
          position: "top-right",
        });
        return;
      }

      toast.success("Password reset successfully!", {
        duration: 2000,
        position: "top-right",
      });
      setStep(5);
    } catch (error) {
      toast.error("Something went wrong. Please try again.", {
        duration: 3000,
        position: "top-right",
      });
    } finally {
      setIsLoading(false);
    }
  }

  // ========== Step Indicator Helpers ==========
  const getStepClass = (stepNumber: number) => {
    // Map visual steps: 1=email, 2=verify, 3=reset
    // Actual internal: 1=email, 2=inbox, 3=code, 4=password, 5=success
    if (
      step > stepNumber + 1 ||
      (stepNumber === 1 && step >= 2) ||
      (stepNumber === 2 && step >= 4) ||
      (stepNumber === 3 && step >= 4)
    ) {
      // completed
      if (stepNumber === 1 && step >= 2) return "bg-[#16a34a] text-white";
      if (stepNumber === 2 && step >= 4) return "bg-[#16a34a] text-white";
      if (stepNumber === 3 && step >= 5) return "bg-[#16a34a] text-white";
    }

    // current
    if (
      (stepNumber === 1 && step === 1) ||
      (stepNumber === 2 && (step === 2 || step === 3)) ||
      (stepNumber === 3 && step === 4)
    ) {
      return "bg-[#16a34a] text-white ring-4 ring-[#dcfce7]";
    }

    return "bg-[#f3f4f6] text-[#99a1af]";
  };

  const getLineClass = (afterStep: number) => {
    if (afterStep === 1) return step >= 2 ? "bg-[#16a34a]" : "bg-[#e5e7eb]";
    if (afterStep === 2) return step >= 4 ? "bg-[#16a34a]" : "bg-[#e5e7eb]";
    return "bg-[#e5e7eb]";
  };

  const isStepCompleted = (stepNumber: number) => {
    if (stepNumber === 1) return step >= 2;
    if (stepNumber === 2) return step >= 4;
    if (stepNumber === 3) return step >= 5;
    return false;
  };

  return (
    <>
      <Toaster />
      <main className="flex-1">
        <div className="bg-white py-10 lg:py-16">
          <div className="mx-auto grid w-full max-w-[1312px] items-center gap-12 px-4 lg:grid-cols-2">
            {/* ========== Left Side Illustration ========== */}
            <div className="hidden lg:block">
              <div className="flex flex-col gap-6 text-center">
                <div className="relative flex h-[384px] w-full items-center justify-center overflow-hidden rounded-2xl bg-linear-to-r from-[#f0fdf4] via-[#f0fdf4] to-[#f3f4f6] shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)]">
                  <span
                    className="absolute top-8 left-12 h-24 w-24 rounded-full bg-[#dcfce7]/80"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute right-14 bottom-6 h-32 w-32 rounded-full bg-[#dcfce7]/70"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute top-20 right-24 h-16 w-16 rounded-full bg-[#d0fae5]"
                    aria-hidden="true"
                  />

                  <span className="absolute top-10 left-[18%] hidden h-[66px] w-[66px] items-center justify-center rounded-xl bg-white shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)] sm:flex">
                    <IoIosSend className="text-3xl text-[#16a34a]" />
                  </span>
                  <span className="absolute right-[16%] bottom-12 hidden h-[66px] w-[66px] items-center justify-center rounded-xl bg-white shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_15px_rgba(0,0,0,0.1)] sm:flex">
                    <FaShieldAlt className="text-3xl text-[#16a34a]" />
                  </span>

                  <div className="relative flex flex-col items-center gap-5">
                    <span className="flex h-[118px] w-[118px] items-center justify-center rounded-3xl bg-white shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
                      {step === 1 && (
                        <MdEmail className="text-6xl text-[#16a34a]" />
                      )}
                      {(step === 2 || step === 3) && (
                        <MdMarkEmailRead className="text-6xl text-[#16a34a]" />
                      )}
                      {step === 4 && (
                        <FaLock className="text-6xl text-[#16a34a]" />
                      )}
                      {step === 5 && (
                        <FaCheckCircle className="text-6xl text-[#16a34a]" />
                      )}
                    </span>
                    <span
                      className="flex items-center gap-3"
                      aria-hidden="true"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          step >= 1 ? "bg-[#16a34a]" : "bg-[#bbf7d0]"
                        }`}
                      />
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          step >= 2 ? "bg-[#16a34a]" : "bg-[#bbf7d0]"
                        }`}
                      />
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          step >= 4 ? "bg-[#16a34a]" : "bg-[#bbf7d0]"
                        }`}
                      />
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <h2 className="text-3xl leading-9 font-bold text-[#1e2939]">
                    {step === 1 && "Reset Your Password"}
                    {(step === 2 || step === 3) && "Check Your Email"}
                    {step === 4 && "Create New Password"}
                    {step === 5 && "Password Reset Successful"}
                  </h2>
                  <p className="text-lg leading-7 font-medium text-[#4a5565]">
                    {step === 1 &&
                      "Don't worry, it happens to the best of us. We'll help you get back into your account in no time."}
                    {(step === 2 || step === 3) &&
                      "We've sent a verification code to your email. Enter it below to continue."}
                    {step === 4 &&
                      "Almost done! Create a strong new password for your account."}
                    {step === 5 &&
                      "Your password has been updated successfully. You can now sign in with your new password."}
                  </p>
                </div>
              </div>
            </div>

            {/* ========== Right Side Form ========== */}
            <div className="w-full">
              <div className="w-full rounded-2xl bg-white shadow-[0_8px_10px_rgba(0,0,0,0.1),0_20px_25px_rgba(0,0,0,0.1)] p-8 sm:p-12">
                <div className="flex flex-col gap-8">
                  {/* Header */}
                  <div className="flex flex-col items-center gap-4 text-center">
                    <Link
                      className="text-3xl leading-9 font-bold text-[#16a34a] transition-opacity hover:opacity-80"
                      href="/"
                    >
                      FreshCart
                    </Link>
                    <div className="flex flex-col items-center gap-3">
                      <h1 className="text-2xl leading-8 font-bold text-[#1e2939]">
                        {step === 1 && "Forgot Password?"}
                        {step === 2 && "Check your inbox"}
                        {step === 3 && "Enter Verification Code"}
                        {step === 4 && "Create New Password"}
                        {step === 5 && "Password Updated"}
                      </h1>
                      <p className="text-base leading-6 font-medium text-[#4a5565]">
                        {step === 1 &&
                          "No worries, we'll send you a reset code"}
                        {step === 2 && (
                          <>
                            We sent a 6-digit reset code to{" "}
                            <span className="font-semibold text-[#101828]">
                              {email}
                            </span>
                            .
                          </>
                        )}
                        {step === 3 && `We sent a code to ${email}`}
                        {step === 4 &&
                          "Your new password must be different from previous passwords"}
                        {step === 5 &&
                          "Your password has been reset successfully. You can now sign in with your new password."}
                      </p>
                    </div>
                  </div>

                  {/* Stepper - hide on success */}
                  {step < 5 && (
                    <div
                      className="flex items-center justify-center"
                      aria-label={`Step ${step <= 1 ? 1 : step <= 3 ? 2 : 3} of 3`}
                    >
                      <div className="flex items-center">
                        <span
                          title="Email"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${getStepClass(1)}`}
                        >
                          {isStepCompleted(1) ? (
                            <FaCheckCircle className="text-xl" />
                          ) : (
                            <MdEmail className="text-2xl" />
                          )}
                        </span>
                        <span
                          className="flex w-20 items-center px-2"
                          aria-hidden="true"
                        >
                          <span className={`h-0.5 w-16 ${getLineClass(1)}`} />
                        </span>
                      </div>
                      <div className="flex items-center">
                        <span
                          title="Verify"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${getStepClass(2)}`}
                        >
                          {isStepCompleted(2) ? (
                            <FaCheckCircle className="text-xl" />
                          ) : (
                            <FaShieldAlt className="text-2xl" />
                          )}
                        </span>
                        <span
                          className="flex w-20 items-center px-2"
                          aria-hidden="true"
                        >
                          <span className={`h-0.5 w-16 ${getLineClass(2)}`} />
                        </span>
                      </div>
                      <div className="flex items-center">
                        <span
                          title="Reset"
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${getStepClass(3)}`}
                        >
                          <FaLock className="text-2xl" />
                        </span>
                      </div>
                    </div>
                  )}

                  {/* ========== STEP 1: Email ========== */}
                  {step === 1 && (
                    <form
                      onSubmit={emailForm.handleSubmit(handleEmailSubmit)}
                      className="flex flex-col gap-6"
                    >
                      <Controller
                        name="email"
                        control={emailForm.control}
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
                              placeholder="Enter your registered email address..."
                              autoComplete="off"
                            />

                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#15803d] disabled:opacity-75"
                      >
                        <IoIosSend className="text-2xl" />
                        <span>
                          {isLoading ? "Sending..." : "Send Reset Code"}
                        </span>
                      </button>

                      <div className="text-center">
                        <Link
                          className="inline-flex items-center gap-2 text-sm leading-5 font-medium text-gray-600 transition-colors hover:text-green-600"
                          href="/signin"
                        >
                          <FaArrowLeft className="text-1xl" />
                          Back to Sign In
                        </Link>
                      </div>
                    </form>
                  )}

                  {/* ========== STEP 2: Check your inbox ========== */}
                  {step === 2 && (
                    <div className="flex flex-col items-center gap-5 text-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f0fdf4] text-[#16a34a]">
                        <MdMarkEmailRead className="text-3xl" />
                      </span>

                      <div className="flex flex-col gap-2">
                        <h2 className="text-xl leading-7 font-bold text-[#1e2939]">
                          Check your inbox
                        </h2>
                        <p className="text-sm leading-5 font-medium text-[#4a5565]">
                          We sent a 6-digit reset code to{" "}
                          <span className="font-semibold text-[#101828]">
                            {email}
                          </span>
                          .
                        </p>
                      </div>

                      <div className="flex w-full flex-col gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-base font-semibold text-white transition-colors hover:bg-[#15803d]"
                        >
                          <FaKeyboard className="text-[15px]" />
                          Enter Verification Code
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setStep(1);
                            emailForm.reset();
                            codeForm.reset();
                          }}
                          className="cursor-pointer text-sm font-medium text-green-600 transition-colors hover:text-[#15803d]"
                        >
                          Use a different email address
                        </button>
                      </div>

                      <Link
                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-green-600"
                        href="/signin"
                      >
                        <FaArrowLeft className="text-[12px]" />
                        Back to Sign In
                      </Link>
                    </div>
                  )}

                  {/* ========== STEP 3: Verification Code ========== */}
                  {step === 3 && (
                    <form
                      onSubmit={codeForm.handleSubmit(handleCodeSubmit)}
                      className="flex flex-col gap-6"
                    >
                      <Controller
                        name="resetCode"
                        control={codeForm.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              className="text-1xl"
                              htmlFor="resetCode"
                            >
                              Verification Code*
                            </FieldLabel>
                            <Input
                              className="h-[50px] text-left tracking-[0.5em] text-2xl font-bold"
                              {...field}
                              id="resetCode"
                              type="text"
                              maxLength={6}
                              aria-invalid={fieldState.invalid}
                              placeholder="••••••"
                              autoComplete="off"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#15803d] disabled:opacity-75"
                      >
                        <FaShieldAlt className="text-xl" />
                        <span>
                          {isLoading ? "Verifying..." : "Verify Code"}
                        </span>
                      </button>

                      <div className="text-center text-sm text-[#4a5565]">
                        Didn't receive the code?{" "}
                        <button
                          type="button"
                          disabled={isResending}
                          onClick={handleResendCode}
                          className="font-semibold text-green-600 hover:text-[#15803d] disabled:opacity-70"
                        >
                          {isResending ? "Resending..." : "Resend"}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* ========== STEP 4: New Password ========== */}
                  {step === 4 && (
                    <form
                      onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)}
                      className="flex flex-col gap-6"
                    >
                      <Controller
                        name="newPassword"
                        control={passwordForm.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              className="text-1xl"
                              htmlFor="newPassword"
                            >
                              New Password*
                            </FieldLabel>
                            <div className="relative">
                              <Input
                                className="h-[45px] pr-12"
                                {...field}
                                id="newPassword"
                                type={showNewPassword ? "text" : "password"}
                                aria-invalid={fieldState.invalid}
                                placeholder="Enter new password..."
                                autoComplete="new-password"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setShowNewPassword((prev) => !prev)
                                }
                                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                                aria-label={
                                  showNewPassword
                                    ? "Hide password"
                                    : "Show password"
                                }
                              >
                                {showNewPassword ? (
                                  <FaEyeSlash className="text-lg" />
                                ) : (
                                  <FaEye className="text-lg" />
                                )}
                              </button>
                            </div>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <Controller
                        name="confirmPassword"
                        control={passwordForm.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              className="text-1xl"
                              htmlFor="confirmPassword"
                            >
                              Confirm Password*
                            </FieldLabel>
                            <div className="relative">
                              <Input
                                className="h-[45px] pr-12"
                                {...field}
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                aria-invalid={fieldState.invalid}
                                placeholder="Confirm new password..."
                                autoComplete="new-password"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setShowConfirmPassword((prev) => !prev)
                                }
                                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                                aria-label={
                                  showConfirmPassword
                                    ? "Hide password"
                                    : "Show password"
                                }
                              >
                                {showConfirmPassword ? (
                                  <FaEyeSlash className="text-lg" />
                                ) : (
                                  <FaEye className="text-lg" />
                                )}
                              </button>
                            </div>
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#15803d] disabled:opacity-75"
                      >
                        <FaLock className="text-xl" />
                        <span>
                          {isLoading ? "Saving..." : "Reset Password"}
                        </span>
                      </button>
                    </form>
                  )}

                  {/* ========== STEP 5: Success ========== */}
                  {step === 5 && (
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
                              Create New Password
                            </h1>
                            <p className="text-base leading-6 font-medium text-[#4a5565]">
                              Your new password must be different from previous
                              passwords
                            </p>
                          </div>
                        </div>
                        <div
                          className="flex items-center justify-center"
                          aria-label="Step 3 of 3"
                        >
                          <div className="flex items-center">
                            <span
                              title="Email"
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors bg-[#16a34a] text-white "
                            >
                              <FaCheckCircle
                                className="text-2xl"
                                aria-hidden="true"
                              />
                            </span>
                            <span
                              className="flex w-20 items-center px-2"
                              aria-hidden="true"
                            >
                              <span className="h-0.5 w-16 bg-[#16a34a]" />
                            </span>
                          </div>
                          <div className="flex items-center">
                            <span
                              title="Verify"
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors bg-[#16a34a] text-white "
                            >
                              <FaCheckCircle
                                className="text-2xl"
                                aria-hidden="true"
                              />
                            </span>
                            <span
                              className="flex w-20 items-center px-2"
                              aria-hidden="true"
                            >
                              <span className="h-0.5 w-16 bg-[#16a34a]" />
                            </span>
                          </div>
                          <div className="flex items-center">
                            <span
                              title="Reset"
                              aria-current="step"
                              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors bg-[#16a34a] text-white ring-4 ring-[#dcfce7]"
                            >
                              <FaLock
                                className=" text-2xl"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col items-center gap-5 text-center">
                          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f0fdf4] text-brand">
                            <FaCheckCircle
                              className="text-3xl"
                              aria-hidden="true"
                            />
                          </span>
                          <div className="flex flex-col gap-2">
                            <h2 className="text-xl leading-7 font-bold text-green-600">
                              Password Updated
                            </h2>
                            <p className="text-sm leading-5 font-medium text-[#4a5565]">
                              Your password has been reset successfully. You can
                              now sign in with your new password.
                            </p>
                          </div>
                          <Link
                            className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#15803d]"
                            href="/signin"
                          >
                            <FaArrowRightToBracket
                              className="text-2xl"
                              aria-hidden="true"
                            />
                            Back to Sign In
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  {step < 5 && step !== 2 && (
                    <div className="border-t border-[#f3f4f6] pt-6 text-center text-sm font-medium text-[#4a5565]">
                      Remember your password?{" "}
                      <Link
                        className="font-semibold text-green-600 transition-colors hover:text-[#15803d]"
                        href="/signin"
                      >
                        Sign In
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
