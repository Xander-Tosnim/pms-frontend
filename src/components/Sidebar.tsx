'use client'
import { logout } from "@/actions/logout";
import { useUser } from "@/context/UserContext";
import Link from "next/link";

export default function Sidebar({ route }: { route: string }) {
    const user = useUser();
    return (
        <div className="min-h-screen fixed left-0 min-w-50 border-r flex items-center justify-between flex-col border-white">
            <div className="mt-4">
                <h1 className="text-2xl">P_M_S</h1>
            </div>
            <div className="border-t-4 border-b-4 flex flex-col gap-1 py-4 border-gray-300 w-full">

                <Link href='/dashboard'>
                    <div className={`${route === 'dashboard' ? 'border border-white' : ''} mx-2 p-1 text-lg`}>
                        Dashboard
                    </div>
                </Link>

                <Link href='/property'>
                    <div className={`${route === 'property' ? 'border border-white' : ''} mx-2 p-1 text-lg`}>
                        Property
                    </div>
                </Link>

                <Link href='/member'>
                    <div className={`${route === 'member' ? 'border border-white' : ''} mx-2 p-1 text-lg`}>
                        Member
                    </div>
                </Link>

            </div>
            <div className="flex flex-col items-center border-t-2 border-white w-full min-h-14">
                <div className="flex flex-col items-center mt-1">
                    <p className="text-lg">{user?.name}</p>
                    <p className="text-sm text-gray-200">{user?.email}</p>
                </div>
                <button
                    className="border rounded-full my-2 py-1 px-6 hover:px-12 hover:text-black hover:bg-red-400 transition-all duration-300 cursor-pointer"
                    onClick={logout}
                >
                    Log Out
                </button>
            </div>
        </div>
    )
}