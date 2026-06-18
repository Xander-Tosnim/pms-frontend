'use client'

export default function MemberCard({ members }: { members: any[] }) {

    return (
        <div className="min-w-2xl mt-3">
            {(members.length === 0) ? (
                <div>There are no members</div>
            ) : (
                <div>
                    {members.map((m, i) => (
                        <div key={i} className="border m-2 p-2 flex justify-between items-center">
                            <div>
                                <h3 className="text-4xl">{m.user.name}</h3>
                                <h3 className="text-xl underline">Property: {m.property.name}</h3>
                                <p className="text-md ">Email: {m.user.email}</p>
                                <p className="text-md ">Phone: {m.user.phone}</p>
                                {m.role === "TENANT" && <p>Rent: {m.rentAmount}</p>}
                                <p className="text-md ">Date Added: {new Intl.DateTimeFormat("en-GB").format(new Date(m.createdAt))}</p>
                            </div>
                            <div className="mr-4 text-2xl font-extrabold tracking-widest text-gray-500">
                                {m.role}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}