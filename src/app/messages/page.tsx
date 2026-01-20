import { mockConversations } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Send, Paperclip } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function MessagesPage() {
  const selectedConversation = mockConversations[0];

  return (
    <div className="container mx-auto h-[calc(100vh-8rem)] p-0">
      <div className="flex h-full border rounded-lg bg-card">
        {/* Sidebar with conversations */}
        <aside className="w-1/3 border-r h-full flex flex-col">
          <div className="p-4 border-b">
            <h2 className="text-2xl font-bold font-headline">Messages</h2>
            <div className="relative mt-2">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages" className="pl-8" />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <nav className="flex flex-col">
              {mockConversations.map((conv, index) => (
                <div
                  key={conv.id}
                  className={cn(
                    'p-4 flex items-start gap-4 cursor-pointer hover:bg-muted/50 border-b',
                    index === 0 && 'bg-muted'
                  )}
                >
                  <Avatar className="h-12 w-12 border">
                    <AvatarImage src={conv.userAvatarUrl} alt={conv.userName} data-ai-hint={conv.userAvatarHint} />
                    <AvatarFallback>{conv.userName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 truncate">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold">{conv.userName}</h3>
                      <p className="text-xs text-muted-foreground">{conv.lastMessageTime}</p>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                      {conv.unreadCount > 0 && (
                        <Badge className="bg-primary text-primary-foreground h-5 w-5 flex items-center justify-center p-0">
                          {conv.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </nav>
          </ScrollArea>
        </aside>

        {/* Main chat area */}
        <main className="w-2/3 flex flex-col h-full">
          <div className="p-4 border-b flex items-center gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={selectedConversation.userAvatarUrl} alt={selectedConversation.userName} data-ai-hint={selectedConversation.userAvatarHint}/>
              <AvatarFallback>{selectedConversation.userName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg">{selectedConversation.userName}</h3>
              <p className="text-sm text-green-500">Online</p>
            </div>
          </div>

          <ScrollArea className="flex-1 p-6 space-y-4">
            {selectedConversation.messages.map((msg) => (
              <div
                key={msg.id}
                className={cn('flex items-end gap-2', msg.sender === 'user' ? 'justify-end' : 'justify-start')}
              >
                {msg.sender === 'other' && (
                  <Avatar className="h-8 w-8">
                     <AvatarImage src={selectedConversation.userAvatarUrl} alt={selectedConversation.userName} data-ai-hint={selectedConversation.userAvatarHint} />
                    <AvatarFallback>{selectedConversation.userName.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2',
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted rounded-bl-none'
                  )}
                >
                  <p>{msg.text}</p>
                  <p className="text-xs mt-1 opacity-70 text-right">{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </ScrollArea>

          <div className="p-4 border-t bg-background">
            <div className="relative">
              <Input placeholder="Type your message..." className="pr-24" />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button size="sm">
                  Send <Send className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
