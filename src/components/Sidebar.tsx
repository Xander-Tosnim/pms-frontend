'use client'
import { logout } from "@/actions/logout";
import { useUser } from "@/context/UserContext";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const user = useUser();
    const handleIsOpen = () => setIsOpen(!isOpen)
    const pathname = usePathname();
    const isActive = (path: string) => pathname.startsWith(`/${path}`)
    return (
        <div>
            <div
                className={`fixed inset-0 bg-black/50 transition-opacity duration-300 lg:hidden ${
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setIsOpen(false)}
            />
            <div className={`min-h-screen bg-black lg:bg-transparent fixed ${isOpen? "" : "-translate-x-52"} lg:translate-x-0 lg:left-0 min-w-50 border-r flex items-center justify-between flex-col transition-transform duration-300 border-white z-10`}>
                <div className="mt-4">
                    <h1 className="text-2xl font-minecraft">HiveBeezeer</h1>
                </div>
                <div className="border-t-4 border-b-4 flex flex-col gap-1 py-4 border-gray-300 w-full">

                    <Link href='/dashboard'>
                        <div className={`${isActive('dashboard') ? 'border rounded-xl text-black bg-white' : 'hover:scale-110'} mx-1.5 p-1.5 text-lg transition-transform duration-300`}>
                            Dashboard
                        </div>
                    </Link>

                    <Link href='/property'>
                        <div className={`${isActive('property') ? 'border rounded-xl text-black bg-white' : 'hover:scale-110'} mx-1.5 p-1.5 text-lg transition-transform duration-300`}>
                            Property
                        </div>
                    </Link>

                    <Link href='/member'>
                        <div className={`${isActive('member') ? 'border rounded-xl text-black bg-white' : 'hover:scale-110'} mx-1.5 p-1.5 text-lg transition-transform duration-300`}>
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
                <button 
                    className="border-2 absolute top-6 right-[-40%] lg:hidden" 
                    onClick={handleIsOpen}
                >{isOpen ? <X size={35} /> : <Menu size={35}/>}
                </button>
            </div>
        </div>
    )
}