import Image from "next/image";
import { poppins, roboto } from "./ui/fonts";
import Link from "next/link";
import heroImage from "../public/images/window.svg";
export default function Home() {
  //if logged in redirect to dashboard
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex text-center min-h-screen w-full max-w-8xl flex-col items-center justify-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className={`${roboto.className} text-9xl`}>
          Welcome to your TO DO
        </h1>
        <h2 className="text-5xl">The place to jot down all your to dos!</h2>
        <Image
          src={heroImage}
          width={100}
          height={100}
          className="hidden md:block"
          alt="temp homepage image"
        />
        <Link href={"/dashboard"}>Log in</Link>
      </main>
    </div>
  );
}
