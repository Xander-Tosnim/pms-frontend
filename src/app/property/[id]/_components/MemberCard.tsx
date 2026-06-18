

export default function MemberCard({ members }: { members: any }) {
    console.log(members)
    return (
        <>
            {members && Array.isArray(members) ? members.map((member: any, i: number) => (
                <div key={i} className="text-white border border-white rounded-xl my-3 flex justify-between items-center">
                    <div className="p-4 space-y-1">
                        <p className="text-2xl">{member.user.name}</p>
                        <p className="text-md ">Email: {member.user.email}</p>
                        <p className="text-md ">Phone: {member.user.phone}</p>
                        {member.role === "TENANT" && <p>Rent: {member.rentAmount}</p>}
                    </div>
                    <div className="mr-4 text-2xl font-extrabold tracking-widest text-gray-500">
                        {member.role === "OWNER" ? `${member.role}(YOU)` : member.role}
                    </div>
                </div>
            )) : null}
        </>
    )
}