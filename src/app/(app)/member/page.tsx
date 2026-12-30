'use client'

import { useEffect, useState } from "react"
import MemberCard from "./_components/MemberCard"
import { getAllMembers } from "@/actions/member"


export default function MemberPage() {
    const [members, setMembers] = useState<any[]>([])

    useEffect(() => {
        getAllMembers().then((data) => {
            if(Array.isArray(data)) setMembers(data)
        })
    }, [])

    return (
        <div className="lg:ml-60 mt-6 mx-5">
            <div className="">
                <h1 className="text-4xl uppercase font-bold">Member</h1>
                <div className="border max-w-xs" />
            </div>
            <MemberCard members={members}/>
        </div>
    )
}