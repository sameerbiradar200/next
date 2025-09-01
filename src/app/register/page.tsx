"use client";

import { useState } from "react";
import { useSignUp } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"form" | "verify">("form");
  const [error, setError] = useState("");

  if (!isLoaded) return null;

  // Step 1: Create user + send OTP
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await signUp.create({
        emailAddress: email,
        password: password,
      });

      // send OTP
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      setStep("verify");
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Something went wrong");
    }
  };

  // Step 2: Verify OTP
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: otp,
      });

      if (completeSignUp.status === "complete") {
        await setActive({ session: completeSignUp.createdSessionId });
        router.push("/dashboard"); // 👈 redirect after success
      } else {
        setError("Verification failed. Try again.");
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || "Invalid or expired code");
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      {step === "form" && (
        <form onSubmit={handleRegister} className="space-y-4">
          <h1 className="text-xl font-bold">Register</h1>
          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Sign Up
          </button>
        </form>
      )}

      {step === "verify" && (
        <form onSubmit={handleVerify} className="space-y-4">
          <h1 className="text-xl font-bold">Verify Email</h1>
          <input
            type="text"
            placeholder="Enter OTP"
            className="border p-2 w-full"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Verify
          </button>
        </form>
      )}
    </div>
  );
}
