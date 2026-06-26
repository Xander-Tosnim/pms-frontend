

export default function MemberCard({ members, invitedMembers }: { members: any; invitedMembers?: any }) {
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
            {invitedMembers && Array.isArray(invitedMembers) ? invitedMembers.map((invitedMember: any, i: number) => (
                <div key={i} className="text-white border border-white rounded-xl my-3 flex justify-between items-center">
                    <div className="p-4 space-y-1">
                        <p className="text-4xl font-bold text-slate-400 border-4 border-slate-500 text-center rounded-xl animate-pulse">{invitedMember.status}</p>
                        <p className="text-md ">Email: {invitedMember.email}</p>
                        {invitedMember.role === "TENANT" && <p>Rent: {invitedMember.rentAmount}</p>}
                    </div>
                    <div className="mr-4 text-2xl font-extrabold tracking-widest text-gray-500">
                        {invitedMember.role}
                    </div>
                </div>
            )) : null}
        </>
    )
}