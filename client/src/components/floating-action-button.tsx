import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { Link } from "wouter";

export default function FloatingActionButton() {
  return (
    <Link href="/ai-chat">
      <Button
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-500 to-teal-400 rounded-full shadow-lg hover:shadow-xl hover:shadow-purple-500/25 transition-all p-0"
        data-testid="button-floating-chat"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </Button>
    </Link>
  );
}
