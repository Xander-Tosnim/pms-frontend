'use client'

import { useUser } from "@/context/UserContext"
import CurrentProperties from "./_components/CurrentProperties";


export default function Dashboard() {

    const user = useUser();
    
    return(
        <div className="ml-60 mt-6">
            <div className="">
                <h1 className="text-4xl uppercase font-bold">Welcome {user?.name}</h1>
                <div className="border max-w-lg"/>
            </div>
            <div className="flex">
                <CurrentProperties />
            </div>
        </div>
    )
}