import NavigationHeader from "@/components/navigation-header";
import Sidebar from "@/components/sidebar";
import PostCard from "@/components/post-card";
import PostCreation from "@/components/post-creation";
import FloatingActionButton from "@/components/floating-action-button";
import { useQuery } from "@tanstack/react-query";
import { PostWithAuthor } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { ChevronDown, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { isAuthenticated } = useAuth();

  const { data: posts, isLoading } = useQuery<PostWithAuthor[]>({
    queryKey: ["/api/posts"],
  });

  return (
    <div className="bg-dark-primary min-h-screen text-white">
      <NavigationHeader />
      
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Sidebar />
          
          <main className="lg:col-span-3">
            <div className="space-y-6">
              <PostCreation />
              
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
                </div>
              ) : (
                <>
                  {posts?.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                  
                  <div className="text-center">
                    <Button 
                      variant="ghost" 
                      className="glass-morphism px-8 py-3 hover:bg-white/10 text-gray-300"
                      data-testid="button-load-more"
                    >
                      <ChevronDown className="w-4 h-4 mr-2" />
                      Load More Posts
                    </Button>
                  </div>
                </>
              )}
            </div>
          </main>
        </div>
      </div>

      {isAuthenticated && (
        <FloatingActionButton />
      )}
    </div>
  );
}
