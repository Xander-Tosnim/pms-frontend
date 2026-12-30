
export default function UnitCard({ units, invitations }: { units: any[]; invitations: any[] }) {
    const groupedUnits = Array.isArray(units)
        ? units.reduce((acc: Record<string, any[]>, unit: any) => {
            const floor = unit?.floor ?? "0";
            if (!acc[floor]) acc[floor] = [];
            acc[floor].push(unit);
            return acc;
        }, {})
        : {};

    const floors = Object.keys(groupedUnits).sort((a, b) => Number(a) - Number(b));

    return (
        <div className="space-y-6">
            {floors.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-600 p-6 text-center text-slate-400">
                    No units available yet.
                </div>
            ) : (
                floors.map((floor) => (
                    <div key={floor} className="flex flex-col gap-4 md:flex-row md:items-start">
                        <div className="md:w-24">
                            <p className="text-lg font-bold uppercase tracking-wider text-slate-400">
                                Floor-{floor}
                            </p>
                        </div>

                        <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
                            {groupedUnits[floor].map((unit: any) => (
                                <div
                                    key={unit.id}
                                    className="flex overflow-hidden rounded-2xl border"
                                >
                                    <div className="flex min-w-35 items-center justify-center bg-white px-4 py-6">
                                        <p className="text-center text-xl font-black tracking-[0.2em] text-black">
                                            {unit.name || "(NO NAME)"}
                                        </p>
                                    </div>

                                    <div className="flex-1 space-y-2 p-4 text-sm text-slate-200">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-slate-400">Tenant</span>
                                            <span className="font-semibold text-white">
                                                {unit.tenant?.name || "—"}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-slate-400">Email</span>
                                            <span className="text-right font-medium text-white">
                                                {unit.tenant?.email || "—"}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-slate-400">Rent</span>
                                            <span className="font-semibold text-white">
                                                {unit.rentAmount || "—"}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="text-slate-400">Status</span>
                                            <span className="font-semibold text-emerald-400">
                                                {unit.state || "UNKNOWN"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}