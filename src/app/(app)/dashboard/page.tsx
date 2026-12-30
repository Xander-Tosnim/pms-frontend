'use client'

import { useUser } from "@/context/UserContext"
import CurrentProperties from "./_components/CurrentProperties";


export default function Dashboard() {

    const user = useUser();
    
    return(
        <div className="lg:ml-60 mx-5 mt-6">
            <div className="bg-gray-100/10 rounded-lg min-h-20 lg:hidden">

            </div>
            <div className="flex flex-col mt-2">
                <h1 className="text-4xl uppercase font-bold">Welcome <span className="text-cyan-300">{user?.name}</span></h1>
                <div className="border max-w-lg"/>
            </div>
            <div className="">
                <CurrentProperties />
            </div>
        </div>
    )
}