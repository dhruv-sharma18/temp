import { Button } from "@/components/ui/button";
import { Search, Plus, Heart, LogIn, LogOut, User, Bot } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Link } from "wouter";
import AuthModal from "./auth-modal";

export default function NavigationHeader() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const logoutMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/auth/logout"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Success",
        description: "Logged out successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Logout failed",
        variant: "destructive",
      });
    },
  });

  const handleLogin = () => {
    setIsAuthModalOpen(true);
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <header className="glass-morphism-strong sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Heart className="text-purple-500 text-2xl fill-current" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-teal-400 bg-clip-text text-transparent">
                PetConnect
              </h1>
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-white hover:text-purple-500 transition-colors" data-testid="link-home">
                Home
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors" data-testid="link-categories">
                Categories
              </a>
              <Link href="/ai-chat">
                <button className="text-gray-400 hover:text-purple-500 transition-colors" data-testid="button-ask-ai">
                  Ask AI
                </button>
              </Link>
              {isAuthenticated && (
                <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors" data-testid="link-profile">
                  Profile
                </a>
              )}
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="glass-morphism hover:bg-white/10"
              data-testid="button-search"
            >
              <Search className="w-4 h-4 text-gray-400" />
            </Button>
            
            {isAuthenticated && (
              <Button 
                className="bg-gradient-to-r from-purple-500 to-teal-400 hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                data-testid="button-ask-question"
              >
                <Plus className="w-4 h-4 mr-2" />
                Ask Question
              </Button>
            )}

            {!isLoading && (
              <>
                {isAuthenticated ? (
                  <div className="flex items-center space-x-3">
                    <img 
                      src={user?.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"} 
                      alt="User profile" 
                      className="w-10 h-10 rounded-full border-2 border-teal-400"
                      data-testid="img-profile"
                    />
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleLogout}
                      className="text-gray-400 hover:text-white transition-colors"
                      data-testid="button-logout"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Button 
                    onClick={handleLogin}
                    className="bg-gradient-to-r from-purple-500 to-teal-400 hover:shadow-lg hover:shadow-purple-500/25 transition-all"
                    data-testid="button-login"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </header>
  );
}
