import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Image, Video, BarChart3 } from "lucide-react";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";

export default function PostCreation() {
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAuth();

  const createPostMutation = useMutation({
    mutationFn: (data: { title: string; content: string; category: string; authorId: string }) =>
      apiRequest("POST", "/api/posts", data),
    onSuccess: () => {
      setContent("");
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const handlePost = () => {
    if (!content.trim() || !user) return;
    
    const lines = content.split('\n');
    const title = lines[0] || content.substring(0, 50);
    const postContent = lines.length > 1 ? lines.slice(1).join('\n') : content;
    
    createPostMutation.mutate({
      title: title,
      content: postContent,
      category: "General Chat",
      authorId: user.id,
    });
  };

  if (!isAuthenticated) {
    return null; // Don't show post creation for non-authenticated users
  }

  return (
    <Card className="glass-morphism hover-lift border-white/10">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <img 
            src={user?.profileImageUrl || "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=50&h=50&fit=crop&crop=face"} 
            alt="Your pet" 
            className="w-12 h-12 rounded-full"
            data-testid="img-user-avatar"
          />
          <div className="flex-1">
            <Textarea
              placeholder="What's on your mind about your pet?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-gray-800/50 border border-white/10 rounded-lg text-white placeholder-gray-400 resize-none focus:outline-none focus:border-purple-500/50 transition-colors min-h-[80px]"
              data-testid="textarea-post-content"
            />
            <div className="flex items-center justify-between mt-4">
              <div className="flex space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-purple-500 transition-colors"
                  data-testid="button-add-image"
                >
                  <Image className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-purple-500 transition-colors"
                  data-testid="button-add-video"
                >
                  <Video className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-purple-500 transition-colors"
                  data-testid="button-add-poll"
                >
                  <BarChart3 className="w-4 h-4" />
                </Button>
              </div>
              <Button 
                onClick={handlePost}
                disabled={!content.trim() || createPostMutation.isPending}
                className="bg-gradient-to-r from-purple-500 to-teal-400 hover:shadow-lg hover:shadow-purple-500/25 transition-all font-medium"
                data-testid="button-post"
              >
                {createPostMutation.isPending ? "Posting..." : "Post"}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
