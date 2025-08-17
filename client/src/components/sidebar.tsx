import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { 
  Heart, 
  Brain, 
  Utensils, 
  Scissors, 
  Dumbbell, 
  MessageCircle, 
  Bot,
  MessageSquare
} from "lucide-react";



const categories = [
  { name: "Health & Wellness", icon: Heart, count: 124, active: true },
  { name: "Behavior", icon: Brain, count: 89, active: false },
  { name: "Nutrition", icon: Utensils, count: 67, active: false },
  { name: "Grooming", icon: Scissors, count: 43, active: false },
  { name: "Training", icon: Dumbbell, count: 91, active: false },
  { name: "General Chat", icon: MessageCircle, count: 156, active: false },
];

const trendingTopics = [
  { rank: 1, title: "Puppy Training Tips", color: "text-teal-400" },
  { rank: 2, title: "Cat Anxiety Solutions", color: "text-purple-500" },
  { rank: 3, title: "Best Dog Foods 2024", color: "text-gray-400" },
];

export default function Sidebar() {
  return (
    <aside className="lg:col-span-1">
      <div className="space-y-6 sticky top-24">
        {/* Categories Card */}
        <Card className="glass-morphism hover-lift border-white/10">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-white">Categories</h3>
            <div className="space-y-3">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.name}
                    className={`flex items-center space-x-3 w-full text-left transition-colors ${
                      category.active 
                        ? "text-purple-500 hover:text-teal-400" 
                        : "text-gray-400 hover:text-teal-400"
                    }`}
                    data-testid={`button-category-${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="flex-1">{category.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      category.active 
                        ? "bg-purple-500/20" 
                        : "bg-gray-700"
                    }`}>
                      {category.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* AI Assistant Card */}
        <Card className="glass-morphism hover-lift border-white/10">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-teal-400 rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">AI Pet Assistant</h3>
                <p className="text-sm text-gray-400">Get instant answers</p>
              </div>
            </div>
            <Link href="/ai-chat" className="block">
              <Button 
                className="w-full bg-gradient-to-r from-purple-500 to-teal-400 hover:shadow-lg hover:shadow-purple-500/25 transition-all font-medium"
                data-testid="button-start-chat"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Start Chat
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Trending Topics */}
        <Card className="glass-morphism hover-lift border-white/10">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-white">Trending Topics</h3>
            <div className="space-y-3">
              {trendingTopics.map((topic) => (
                <div key={topic.rank} className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${topic.color}`}>
                    #{topic.rank}
                  </span>
                  <span className="text-sm text-gray-300">{topic.title}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
}
