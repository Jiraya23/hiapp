import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Megaphone, Plus, UserPlus } from "lucide-react"

const actions = [
    { label: "Nouveau document", description: "Uploader un fichier", icon: Plus, color: "bg-blue-500", bg : "bg-blue-50" },
    { label: "Nouvelle annonce", description: "Publier une annonce", icon: Megaphone, color: "bg-green-500", bg : "bg-green-50" },
    { label: "Ajouter un ami", description: "Rechercher des collègues", icon: UserPlus, color: "bg-purple-500", bg : "bg-purple-50" },
];

function QuickActions() {
    return (
        <div className="px-8 pb-6">
            <Card className="bg-white border-gray-200 p-6">
                <CardContent className="p-0">
                    <h2 className="text-base font-semibold text-gray-800 mb-4">Actions Rapides</h2>
                    <div className="grid grid-cols-3 gap-4">
                        {actions.map((act, index) => {
                            const Icon = act.icon;
                            return (
                                <Button
                                    key={index}
                                    variant="ghost"
                                    className={`flex items-center justify-start gap-3 p-4 rounded-xl cursor-pointer h-auto w-full hover:bg-transparent ${act.bg}`}
                                >
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${act.color}`}>
                                        <Icon className="w-5 h-5 text-white" />
                                    </div>

                                    <div className="flex flex-col gap-0.5 items-start">
                                        <span className="text-sm font-semibold text-gray-800">{act.label}</span>
                                        <span className="text-xs text-gray-500">{act.description}</span>
                                    </div>
                                </Button>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default QuickActions
