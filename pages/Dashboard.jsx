import QuickActions from "@/composants/dashboard/QuickActions"
import StatsCards from "@/composants/dashboard/StatsCards"
import WelcomeBanner from "@/composants/dashboard/WelcomeBanner"


function Dashboard() {
  return (
    <main className="w-full pt-16">
        <WelcomeBanner />
        <StatsCards />
        <QuickActions />
    </main>
  )
}

export default Dashboard
