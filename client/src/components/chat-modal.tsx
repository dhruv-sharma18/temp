import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, X, Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ChatMessage } from "@shared/schema";
import { useAuth } from "@/hooks/useAuth";

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChatModal({ isOpen, onClose }: ChatModalProps) {
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAuth();
  
  const userId = user?.id;

  const { data: messages = [] } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat", userId],
    enabled: isOpen && isAuthenticated && !!userId,
  });

  const sendMessageMutation = useMutation({
    mutationFn: (data: { content: string; isUser: number; userId: string }) =>
      apiRequest("POST", "/api/chat", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat", userId] });
      setInputMessage("");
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-morphism-strong border-white/10 max-w-lg h-96 p-0 flex flex-col">
        {/* Chat Header */}
        <DialogHeader className="flex flex-row items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-teal-400 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white" data-testid="text-chat-title">AI Pet Assistant</h3>
              <p className="text-sm text-green-400" data-testid="status-online">Online</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            data-testid="button-close-chat"
          >
            <X className="w-4 h-4" />
          </Button>
        </DialogHeader>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4" data-testid="chat-messages-container">
          {messages.length === 0 && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-teal-400 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="glass-morphism rounded-lg p-3 max-w-xs message-bubble">
                <p className="text-sm text-white" data-testid="text-initial-message">
                  Hello! I'm your AI pet assistant. How can I help you with your furry friend today?
                </p>
              </div>
            </div>
          )}
          
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-3 message-bubble ${
                message.isUser ? "justify-end" : ""
              }`}
            >
              {message.isUser ? (
                <>
                  <div className="bg-gradient-to-r from-purple-500 to-teal-400 rounded-lg p-3 max-w-xs">
                    <p className="text-sm text-white" data-testid={`text-user-message-${message.id}`}>
                      {message.content}
                    </p>
                  </div>
                  <img 
                    src={user?.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"} 
                    alt="You" 
                    className="w-8 h-8 rounded-full flex-shrink-0"
                    data-testid={`img-user-avatar-${message.id}`}
                  />
                </>
              ) : (
                <>
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-teal-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="glass-morphism rounded-lg p-3 max-w-xs">
                    <p className="text-sm text-white" data-testid={`text-ai-message-${message.id}`}>
                      {message.content}
                    </p>
                  </div>
                </>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-6 border-t border-white/10">
          <div className="flex space-x-3">
            <Input
              type="text"
              placeholder="Ask about your pet..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-gray-800/50 border border-white/10 text-white placeholder-gray-400 focus:border-purple-500/50"
              data-testid="input-chat-message"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || sendMessageMutation.isPending}
              className="bg-gradient-to-r from-purple-500 to-teal-400 hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              data-testid="button-send-message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
