import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Send, Bot, User, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ChatMessage } from "@shared/schema";
import { useAuth } from "@/hooks/useAuth";

export default function AIChatPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const { user } = useAuth();
  
  const userId = user?.id;

  const { data: messages = [] } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat", userId],
    enabled: !!userId,
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data: { content: string; isUser: number; userId: string }) =>
      apiRequest("POST", "/api/chat", data),
    onSuccess: () => {
      setInputMessage("");
      queryClient.invalidateQueries({ queryKey: ["/api/chat", userId] });
    },
  });

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !userId) return;
    
    sendMessageMutation.mutate({
      content: inputMessage,
      isUser: 1,
      userId,
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Redirect to home if not authenticated
  if (!isLoading && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Authentication Required</h1>
          <p className="text-gray-400 mb-6">You need to be logged in to use the AI chat.</p>
          <Link href="/">
            <Button className="bg-gradient-to-r from-purple-500 to-teal-400">
              Go to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-white hover:bg-white/10"
                  data-testid="button-back-home"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Forum
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-teal-400 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">PetCare AI Assistant</h1>
                  <p className="text-sm text-gray-400">Your AI companion for pet care advice</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-gray-300">Powered by AI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="max-w-4xl mx-auto px-6 py-6 h-[calc(100vh-120px)] flex flex-col">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto space-y-6 mb-6" data-testid="chat-messages-container">
          {messages.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-teal-400 flex items-center justify-center mx-auto mb-4">
                <Bot className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to PetCare AI!</h2>
              <p className="text-gray-400 max-w-md mx-auto">
                Ask me anything about your pet's health, behavior, training, or general care. 
                I'm here to help you give your furry friend the best care possible.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 max-w-2xl mx-auto">
                <Card className="glass-morphism border-white/10 p-4 hover:border-purple-500/30 transition-colors cursor-pointer"
                      onClick={() => setInputMessage("My dog has been acting lethargic lately. What could be the cause?")}>
                  <p className="text-white text-sm">My dog has been acting lethargic lately. What could be the cause?</p>
                </Card>
                <Card className="glass-morphism border-white/10 p-4 hover:border-purple-500/30 transition-colors cursor-pointer"
                      onClick={() => setInputMessage("How often should I feed my cat?")}>
                  <p className="text-white text-sm">How often should I feed my cat?</p>
                </Card>
                <Card className="glass-morphism border-white/10 p-4 hover:border-purple-500/30 transition-colors cursor-pointer"
                      onClick={() => setInputMessage("What's the best way to train a puppy?")}>
                  <p className="text-white text-sm">What's the best way to train a puppy?</p>
                </Card>
                <Card className="glass-morphism border-white/10 p-4 hover:border-purple-500/30 transition-colors cursor-pointer"
                      onClick={() => setInputMessage("My bird seems stressed. How can I help?")}>
                  <p className="text-white text-sm">My bird seems stressed. How can I help?</p>
                </Card>
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex space-x-4 ${message.isUser ? "justify-end" : "justify-start"}`}
                data-testid={`message-${message.id}`}
              >
                {!message.isUser && (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-teal-400 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                )}
                <div className={`max-w-[70%] ${message.isUser ? "order-1" : ""}`}>
                  <div className={`rounded-2xl px-4 py-3 ${
                    message.isUser 
                      ? "bg-gradient-to-r from-purple-500 to-teal-400 text-white ml-auto" 
                      : "glass-morphism border-white/10 text-white"
                  }`}>
                    <p className="whitespace-pre-wrap" data-testid={`text-message-content-${message.id}`}>
                      {message.content}
                    </p>
                  </div>
                  <p className={`text-xs text-gray-400 mt-1 ${message.isUser ? "text-right" : "text-left"}`}>
                    {message.isUser ? "You" : "AI Assistant"} • {new Date(message.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                {message.isUser && (
                  <img 
                    src={user?.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"} 
                    alt="You" 
                    className="w-10 h-10 rounded-full flex-shrink-0"
                    data-testid={`img-user-avatar-${message.id}`}
                  />
                )}
              </div>
            ))
          )}
          {sendMessageMutation.isPending && (
            <div className="flex space-x-4 justify-start">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-teal-400 flex items-center justify-center flex-shrink-0">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="glass-morphism border-white/10 rounded-2xl px-4 py-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="glass-morphism border-white/10 rounded-2xl p-4">
          <div className="flex space-x-4">
            <div className="flex-1">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask me anything about your pet..."
                className="bg-transparent border-none text-white placeholder-gray-400 text-lg focus:ring-0 focus:outline-none"
                data-testid="input-chat-message"
              />
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || sendMessageMutation.isPending}
              className="bg-gradient-to-r from-purple-500 to-teal-400 hover:shadow-lg hover:shadow-purple-500/25 rounded-xl px-6"
              data-testid="button-send-message"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
            <span>Press Enter to send, Shift + Enter for new line</span>
            <span>AI responses are simulated for demo purposes</span>
          </div>
        </div>
      </div>
    </div>
  );
}