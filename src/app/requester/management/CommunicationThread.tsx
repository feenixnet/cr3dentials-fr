import React, { useState } from "react";
import { Send, Paperclip } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface CommunicationThreadProps {
  requestId: string;
}

export const CommunicationThread = ({
  requestId
}: CommunicationThreadProps) => {
  const [message, setMessage] = useState("");

  return (
    <Card className="flex flex-col h-full">
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-[400px] p-4">
          <div className="space-y-4">
            <Message 
              sender="System" 
              content="Verification request created and sent to prover." 
              time="Oct 15, 2023 10:00 AM" 
              type="system" 
            />
            <Message 
              sender="John Doe" 
              content="Please provide the requested documents within 7 days." 
              time="Oct 15, 2023 10:05 AM" 
              type="sent" 
            />
            <Message 
              sender="Alice Johnson" 
              content="I'll prepare the documents and submit them soon." 
              time="Oct 15, 2023 11:30 AM" 
              type="received" 
            />
          </div>
        </ScrollArea>
      </CardContent>
      <Separator />
      <CardFooter className="p-4">
        <div className="flex flex-col w-full space-y-2">
          <Textarea 
            placeholder="Type your message..." 
            className="resize-none" 
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="flex justify-between items-center">
            <Button variant="outline" size="sm" className="text-gray-600">
              <Paperclip size={16} className="mr-1" />
              Attach
            </Button>
            <Button size="sm">
              <Send size={16} className="mr-2" />
              Send
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};

const Message = ({
  sender,
  content,
  time,
  type
}: {
  sender: string;
  content: string;
  time: string;
  type: "sent" | "received" | "system";
}) => {
  if (type === "system") {
    return (
      <div className="flex justify-center">
        <span className="text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
          {content}
        </span>
      </div>
    );
  }

  const isReceived = type === "received";
  
  return (
    <div className={`flex ${isReceived ? "justify-start" : "justify-end"}`}>
      {isReceived && (
        <Avatar className="h-8 w-8 mr-2">
          <AvatarFallback>{sender.charAt(0)}</AvatarFallback>
        </Avatar>
      )}
      <div className={`max-w-md rounded-lg p-3 ${isReceived ? "bg-gray-100 text-gray-900" : "bg-blue-600 text-white"}`}>
        <p className="text-sm font-medium mb-1">{sender}</p>
        <p className="text-sm">{content}</p>
        <p className={`text-xs mt-1 ${isReceived ? "text-gray-500" : "text-blue-200"}`}>
          {time}
        </p>
      </div>
      {!isReceived && (
        <Avatar className="h-8 w-8 ml-2">
          <AvatarFallback>{sender.charAt(0)}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};