"use client";

import { Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { tokenVerification } from "../action";

export default function VerifyPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const hasVerified = useRef(false);

  const [tokenInput, setTokenInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token || hasVerified.current) return;

    const verificationToken = token;
    hasVerified.current = true;

    async function verifyToken() {
      setError(null);
      setLoading(true);

      try {
        const result = await tokenVerification(verificationToken);

        if (result?.error) {
          setError(result.error);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    verifyToken();
  }, [token]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedToken = tokenInput.trim();

    if (!trimmedToken) {
      setError("Please enter the verification token.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const result = await tokenVerification(trimmedToken);

      if (result?.error) {
        setError(result.error);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-screen items-center justify-center p-4">
      {token ? (
        <div className="flex flex-col items-center gap-4 rounded-xl bg-white/90 p-6 shadow-lg">
          <div className="flex items-center gap-3 text-2xl font-semibold text-slate-900">
            <span>Verifying</span>
            <Loader2 size={24} className="animate-spin" />
          </div>

          {loading && (
            <p className="text-sm text-slate-600">Checking token...</p>
          )}

          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-xl border px-6 py-10 shadow-lg"
        >
          <label
            htmlFor="verifyToken"
            className="mb-2 block text-center text-lg font-medium"
          >
            Please verify with token given to your email
            <br />
            or click the link in the email
          </label>

          <input
            id="verifyToken"
            value={tokenInput}
            onChange={(event) => setTokenInput(event.target.value)}
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
            placeholder="Enter verification token"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full cursor-pointer rounded-full border border-white bg-black px-4 py-2 text-white transition-all duration-500 ease-in-out hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify"}
          </button>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        </form>
      )}
    </div>
  );
}
