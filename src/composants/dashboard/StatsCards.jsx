import { Card, CardContent } from "@/components/ui/card"
import api from "../../services/api"
import { Clock, Mail, MessageSquare, Users } from "lucide-react"
import { useEffect, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"


/* qa */
export default function StatsCards() {

    const [data, setDate] = useState(null);

    const [count, setCount] = useState({
        conversation: 0,
        amis: 0,
        invitations: 0,
        messages: 0
    })
    const stats = [
        { label: "Conversation", icon: MessageSquare, color: "bg-blue-500", value: count.conversation, link: "Voir tout" },
        { label: "Amis", icon: Users, color: "bg-green-500", value: count.amis, link: "Voir tout" },
        { label: "Invitations", icon: Clock, color: "bg-yellow-500", value: count.invitations, link: "Voir tout" },
        { label: "Messages envoyés", icon: Mail, color: "bg-purple-500", value: count.messages, link: "Voir tout" },

    ]
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/comments'),
            api.get('/users'),
            api.get('/todos'),
            api.get('/posts'),
        ]).then(([comments, users, todos, posts]) => {
            setCount({
                conversation: comments.data.length,
                amis: users.data.length,
                invitations: todos.data.length,
                messages: posts.data.length
            })
            setLoading(false)
        })
    }, [])

  return (
  <div className="grid grid-cols-[repeat(4,1fr)] gap-4 px-8 pb-6">
    {loading ? (
      [...Array(4)].map((_, i) => (
        <Card key={i} className="p-4 bg-white border-gray-200">
          <CardContent className="p-0 flex flex-col gap-3">
            <Skeleton className="h-10 w-full rounded-lg" />
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-4 w-24" />
          </CardContent>
        </Card>
      ))
    ) : (
      stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="p-4 flex flex-col gap-3 bg-white text-gray-800 border-gray-200">
            <CardContent className="p-0 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-gray-500 font-medium">{stat.label}</span>
                  <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
                </div>
              </div>
              <span className="text-sm text-blue-500 cursor-pointer">Voir tout →</span>
            </CardContent>
          </Card>
        )
      })
    )}
  </div>
)
}