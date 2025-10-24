import { getUserSession } from "@/services/auth/user";
import Link from "next/link";

const Hero = async () => {
  const user = await getUserSession();
  return (
    <section className="hero">
      <div className="container mx-auto px-4">
        <h1 className="hero-h1">
          Unlock a New Language with Your Personal AI Tutor
        </h1>
        <p className="hero-p">
          Generate custom lessons and practice conversations in real-time.
          Learning a language has never been this personal or effective.
        </p>
        <div className="mt-10">
          <Link href={user ? "/dashboard" : "/sign-in"} className="hero-link">
            Start Learning for Free
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
