import { useEffect, useRef, useState } from 'react';
import { getBotReply } from '../data/automation';
import { useTimeouts } from './useTimeouts';

interface Message {
  text: string;
  fromUser: boolean;
}

export function useChatDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const chatRef = useRef<HTMLDivElement>(null);
  const later = useTimeouts();

  useEffect(() => {
    const el = chatRef.current;
    if (el && messages.length) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { text, fromUser: true }]);
    later(() => setMessages((prev) => [...prev, { text: getBotReply(text), fromUser: false }]), 350);
  };

  const reset = () => {
    later.clear();
    setMessages([]);
  };

  return { messages, send, reset, chatRef };
}
