import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Search, Moon, Volume2, Bell, LayoutDashboard, MessageSquare, Users, FileText, Megaphone, Star, UserCircle } from "lucide-react"


const navLinks = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Messages", icon: MessageSquare },
    { label: "Amis", icon: Users },
    { label: "Documents", icon: FileText },
    { label: "Annonces", icon: Megaphone },
    { label: "Evaluations", icon: Star },
    { label: "Utilisateurs", icon: UserCircle }

];

function Navbar() {

    return (
        
            <header className="fixed top-0 left-0 right-0 z-50 box-border bg-white border-b border-gray-200  py-2 px-10">
                <div className="flex items-center justify-between gap-4 min-w-0 ">
                    {/* Logo */}
                    <div className="flex items-center gap-3 min-w-fit">
                        <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-sm font-bold">H</div>
                        <span className="font-bold text-gray-800 text-lg">hiapp</span>
                    </div>

                    <Separator orientation="vertical" className="h-8 bg-gray-500" />

                    {/* Navigation */}
                    <nav className="flex items-center gap-1">
                        {navLinks.map((navlink, index) => {
                            const Icon = navlink.icon;
                            return (
                                <Button variant="ghost" className="flex-col items-center h-auto py-1 px-2 text-gray-500 hover:text-blue-600 hover:bg-transparent" key={index} >
                                    <Icon className="w-4 h-4" />
                                    <span className="text-[11px] font-medium">{navlink.label}</span>
                                </Button>
                            )
                        })}
                    </nav>

                    {/* Droite */}
                    <div className="flex items-center gap-2 ml-5">
                        <div className="relative ">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                                className="pl-12 w-48 h-12 text-sm bg-gray-50 border-gray-200"
                                placeholder="Rechercher..."
                            />

                        </div>
                        <Button variant='ghost' size="icon" className="w-8 h-8 text-gray-600 mx-2" ><Moon className="w-4 h-4" /></Button>
                        <Button variant='ghost' size="icon" className="w-8 h-8 text-gray-600 mx-2"><Volume2 className="w-4 h-4" /></Button>
                        <Button variant='ghost' size="icon" className="w-8 h-8 text-gray-600 mx-2"><Bell className="w-4 h-4" /></Button>
                        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-bold-text-gray-700">AS</div>
                    </div>
                </div>

            </header>
        
    )
}
export default Navbar