
export default function WelcomeBanner() {

    return (
        <div className="w-full px-8 py-7">
            <div className=" box-border bg-white flex items-center justify-start rounded-2xl p-7 mb-5">
                <h1 className="text-xl font-semibold text-gray-800 mb-4">Dashboard</h1>
            </div>
            <div className="w-full rounded-2xl p-8 flex items-center justify-between bg-gradient-to-r from-blue-500 to-purple-600">
                <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-bold text-white">Bienvenue, Admin Système!</h2>
                    <p className="text-sm text-white/80">Thursday 29 January 2026</p>
                </div>
                <div className="w-16 h-16 rounded-full bg-white/30 flex items-center justify-center text-white text-xl font-bold">
                    AS
                </div>
            </div>
        </div>
    )
}