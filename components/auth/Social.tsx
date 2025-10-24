"use client";

import {
  GithubAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { auth } from "@/services/firebase";
import { storeUser } from "@/services/auth/user";
import { saveUserToDatabase } from "@/services/auth/saveUser";

const Social = () => {
  const pathname = usePathname();
  const [pending, setPending] = useState(false);
  const isSignIn = pathname === "/sign-in";
  const router = useRouter();
  const githubProvider = new GithubAuthProvider();
  const googleProvider = new GoogleAuthProvider();

  const handleLogin = async ({
    provider,
  }: {
    provider: GithubAuthProvider | GoogleAuthProvider;
  }) => {
    setPending(true);
    await signInWithPopup(auth, provider)
      .then(async () => {
        const response = await saveUserToDatabase({
          id: auth.currentUser!.uid,
          name:
            auth.currentUser!.displayName ||
            auth.currentUser!.email!.split("@")[0],
          email: auth.currentUser!.email!,
          image: auth.currentUser!.photoURL || "",
          isPro: false,
        });
        if (!response.success) {
          toast.error("Failed to save user to database.");
          setPending(false);
          return;
        }
        await storeUser({
          id: auth.currentUser!.uid,
          name:
            auth.currentUser!.displayName ||
            auth.currentUser!.email!.split("@")[0],
          email: auth.currentUser!.email!,
          image: auth.currentUser!.photoURL || "",
        });
        toast.success("Successfully signed!");
        router.push("/dashboard");
        setPending(false);
      })
      .catch((error) => {
        toast.error(`Error signing in with Github: ${error.message}`);
        setPending(false);
      });
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <Button
        variant="outline"
        className="w-full cursor-pointer"
        onClick={() => handleLogin({ provider: githubProvider })}
        disabled={pending}
      >
        Login with Github
      </Button>
      <Button
        variant="outline"
        className="w-full cursor-pointer"
        onClick={() => handleLogin({ provider: googleProvider })}
        disabled={pending}
      >
        Login with Google
      </Button>
      <p className="font-semibold text-sm">
        Don't have an account
        <Link
          className="hover:underline font-bold"
          href={isSignIn ? "sign-up" : "/sign-in"}
        >
          {isSignIn ? " Sign up" : " Sign in"}
        </Link>
      </p>
    </div>
  );
};

export default Social;
