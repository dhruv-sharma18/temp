import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Share, Bookmark } from "lucide-react";
import { PostWithAuthor } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { formatDistanceToNow } from "date-fns";

interface PostCardProps {
  post: PostWithAuthor;
}

const categoryColors: Record<string, string> = {
  "Health & Wellness": "bg-red-500/20 text-red-400",
  "Behavior": "bg-blue-500/20 text-blue-400",
  "Training": "bg-green-500/20 text-green-400",
  "Nutrition": "bg-yellow-500/20 text-yellow-400",
  "Grooming": "bg-purple-500/20 text-purple-400",
  "General Chat": "bg-gray-500/20 text-gray-400",
};

export default function PostCard({ post }: PostCardProps) {
  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: () => apiRequest("POST", `/api/posts/${post.id}/like`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
  });

  const handleLike = () => {
    likeMutation.mutate();
  };

  const timeAgo = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });

  return (
    <Card className="glass-morphism hover-lift border-white/10">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <img 
            src={post.author.profileImageUrl || "https://images.unsplash.com/photo-1552053831-71594a27632d?w=50&h=50&fit=crop&crop=face"} 
            alt={`${post.author.username} profile`}
            className="w-12 h-12 rounded-full border-2 border-teal-400/30"
            data-testid={`img-avatar-${post.id}`}
          />
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h4 className="font-semibold text-white" data-testid={`text-username-${post.id}`}>
                {post.author.username}
              </h4>
              {post.author.badge && (
                <Badge className="text-purple-400 bg-purple-500/20 border-purple-500/30">
                  {post.author.badge}
                </Badge>
              )}
              <span className="text-gray-400 text-sm" data-testid={`text-time-${post.id}`}>
                {timeAgo}
              </span>
            </div>
            <div className="mb-3">
              <Badge className={`mb-2 ${categoryColors[post.category] || "bg-gray-500/20 text-gray-400"}`}>
                {post.category}
              </Badge>
              <h3 className="text-lg font-semibold text-white mb-2" data-testid={`text-title-${post.id}`}>
                {post.title}
              </h3>
              <p className="text-gray-300 leading-relaxed" data-testid={`text-content-${post.id}`}>
                {post.content}
              </p>
            </div>
            {post.image && (
              <img 
                src={post.image} 
                alt="Post content" 
                className="rounded-lg w-full h-48 object-cover mb-4"
                data-testid={`img-post-${post.id}`}
              />
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLike}
                  className={`flex items-center space-x-2 transition-colors ${
                    likeMutation.isPending 
                      ? "text-purple-500" 
                      : "text-gray-400 hover:text-teal-400"
                  }`}
                  disabled={likeMutation.isPending}
                  data-testid={`button-like-${post.id}`}
                >
                  <Heart className="w-4 h-4" />
                  <span>{post.likes}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center space-x-2 text-gray-400 hover:text-purple-500 transition-colors"
                  data-testid={`button-comment-${post.id}`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.commentCount}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center space-x-2 text-gray-400 hover:text-pink-500 transition-colors"
                  data-testid={`button-share-${post.id}`}
                >
                  <Share className="w-4 h-4" />
                  <span>Share</span>
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white transition-colors"
                data-testid={`button-bookmark-${post.id}`}
              >
                <Bookmark className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
