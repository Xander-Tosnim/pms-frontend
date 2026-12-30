import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center h-screen justify-center flex-col">
      <div className="py-4">
        <h1 className="text-6xl font-minecraft">HiveBeezerr</h1>
      </div>
      <div className="py-4">
        <Link href="/login" className="text-2xl border border-white py-2 px-10 rounded-full cursor-pointer hover:bg-white hover:text-black hover:px-20 transition-all duration-300">
            Next
        </Link>
      </div>
    </div>
  );
}
