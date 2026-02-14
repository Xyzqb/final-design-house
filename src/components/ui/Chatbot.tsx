import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Smile, ChevronDown, Phone, Mail } from 'lucide-react';
import EmojiPicker, { EmojiClickData } from "emoji-picker-react";
import ChatbotIcon from "./ChatbotIcon";

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
  type?: 'text' | 'options';
  options?: string[];
}

interface QuickReply {
  text: string;
  category?: string;
}

const EnhancedChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "👋 Hi! I'm Design House Assistant. Ask me anything about our services!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState<boolean>(false);

  const portfolioQuestions: QuickReply[] = [
    { text: 'What interior services do you offer?', category: 'interiors' },
    { text: 'Tell me about merchandising portfolio', category: 'merchandising' },
    { text: 'What are kiosk services?', category: 'kiosk' },
    { text: 'Do you design signage?', category: 'signage' },
    { text: 'Office interior solutions?', category: 'office' },
    { text: 'Show furniture portfolio', category: 'furniture' },
    { text: 'Exhibition & Events services?', category: 'events' },
    { text: 'How can I contact you?', category: 'contact' },
  ];

  const responses: Record<string, string> = {
    interiors: `We specialize in various interior services:

✓ Retail Interiors - Creating engaging retail spaces
✓ Corporate Interiors - Professional office environments  
✓ Restaurant Interiors - Unique dining experiences
✓ Shop in Shop - Boutique store designs

View our portfolio: www.designhouseindia.com/portfolio/interior

Would you like to see specific examples or get a quote?`,

    merchandising: `Our merchandising services include:

✓ Retail Merchandising - Eye-catching product displays
✓ Acrylic Table Tops - Premium display solutions
✓ Gondola Displays - Versatile shelving systems
✓ Window Displays - Attractive storefront designs

These solutions help maximize your product visibility and sales!`,

    kiosk: `We design and build:

✓ Retail Kiosks - Standalone sales points
✓ Mobile Booths - Portable exhibition booths

Perfect for:
• Shopping malls
• Events and exhibitions
• Temporary retail setups
• Brand activations`,

    signage: `Our signage portfolio covers:

✓ Indoor & Outdoor Signage
✓ Illuminated Signs & LED boards
✓ Wayfinding Systems
✓ Brand Identity Signage
✓ 3D Letter Signage`,

    office: `Office Interior Solutions:

✓ Modular Work Stations - Flexible workspace layouts
✓ MD Cabin - Executive office designs  
✓ Office Chairs - Ergonomic seating solutions
✓ Meeting rooms & Conference areas
✓ Breakout spaces

Creating productive and comfortable work environments!`,

    furniture: `Our furniture portfolio features:

✓ Modular Wardrobes - Customized storage solutions
✓ Modular Kitchen - Modern kitchen designs
✓ LCD Units - Entertainment centers
✓ Sofas - Comfortable seating solutions
✓ Dining sets & Bedroom furniture

All designed with quality craftsmanship and style!`,

    events: `Exhibition & Events Services:

✓ Exhibition Stall Designs
✓ Trade Show Booths
✓ Corporate Event Setups
✓ Product Launch Displays
✓ Brand Activations

We create memorable experiences that showcase your brand effectively!`,

    contact: `Let's Connect!

Email: info@designhouseindia.com
Phone: +91-XXXXXXXXXX
Website: www.designhouseindia.com

Visit our office:
Design House India Pvt. Ltd.
[Your Address]

We'd love to discuss your project! 

Would you like to schedule a consultation?`,
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMinimized]);

  const addBotResponse = (text: string, delay: number = 800) => {
    setIsTyping(true);
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now().toString(),
        text,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, delay);
  };

  const handleQuickReply = (reply: QuickReply) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: reply.text,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setShowQuickReplies(false);

    // Add bot response
    const responseText = reply.category
      ? responses[reply.category]
      : "Thank you for your question! Our team will get back to you shortly with detailed information.";
    addBotResponse(responseText);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    const query = inputValue.toLowerCase();
    setInputValue('');
    setShowQuickReplies(false);

    // Smart response based on keywords
    let responseText = "Thanks for reaching out! Our design experts will review your query and get back to you soon. In the meantime, feel free to explore our portfolio!";

    if (query.includes('interior') || query.includes('retail') || query.includes('corporate')) {
      responseText = responses.interiors;
    } else if (query.includes('merchandising') || query.includes('display') || query.includes('window')) {
      responseText = responses.merchandising;
    } else if (query.includes('kiosk') || query.includes('booth')) {
      responseText = responses.kiosk;
    } else if (query.includes('signage') || query.includes('sign')) {
      responseText = responses.signage;
    } else if (query.includes('office') || query.includes('workspace')) {
      responseText = responses.office;
    } else if (query.includes('furniture') || query.includes('wardrobe') || query.includes('kitchen')) {
      responseText = responses.furniture;
    } else if (query.includes('exhibition') || query.includes('event') || query.includes('trade show')) {
      responseText = responses.events;
    } else if (query.includes('contact') || query.includes('email') || query.includes('phone') || query.includes('call')) {
      responseText = responses.contact;
    } else if (query.includes('price') || query.includes('cost') || query.includes('quote')) {
      responseText = "💰 For pricing information, we'll need to understand your specific requirements. Could you please share:\n\n• Project type (interior/furniture/signage, etc.)\n• Approximate size/area\n• Location\n• Timeline\n\nOr call us at +91-XXXXXXXXXX for an instant quote!";
    }

    addBotResponse(responseText, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleAddEmoji = () => {
    setInputValue(prev => prev + " 😊");
    inputRef.current?.focus();
  };

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    setInputValue((prev) => prev + emojiData.emoji);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-10 z-40 group p-2"
          aria-label="Open chat"
        >
          <div className="relative">
            {/* "We Are Here!" - Curved Text Using SVG */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 pointer-events-none">
              <svg width="140" height="70" viewBox="0 0 140 70">
                <defs>
                  <path
                    id="curve"
                    d="M 10 55 Q 70 10 130 55"
                    fill="transparent"
                  />
                  <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: '#1E3988', stopOpacity: 1 }} />
                    <stop offset="50%" style={{ stopColor: '#2A4AA8', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#1E3988', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                <text>
                  <textPath
                    href="#curve"
                    startOffset="50%"
                    textAnchor="middle"
                    style={{
                      fill: '#ffffff',          // 🤍 pure white text
                      fontSize: '16px',
                      fontWeight: '800',
                      fontFamily: 'Arial, sans-serif',
                      letterSpacing: '1.1px',
                      filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.45))' // light shadow for readability
                    }}
                  >
                    We Are Here!
                  </textPath>
                </text>
              </svg>
            </div>
            {/* Main Button with pulse ring */}
            <div className="relative">
              <div className="absolute inset-0 bg-[#1E3988] rounded-full animate-ping opacity-75"></div>
              <div className="relative w-16 h-16 bg-gradient-to-br from-[#1E3988] to-[#152B6B] rounded-full flex items-center justify-center shadow-2xl hover:shadow-[#1E3988]/50 transition-all hover:scale-110">
                <ChatbotIcon size={50} />
              </div>
            </div>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-6 right-20 z-40 bg-white rounded-2xl shadow-2xl transition-all duration-300 ${isMinimized ? 'w-80 h-16' : 'w-96 h-[480px]'
            } flex flex-col overflow-hidden`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1E3988] via-[#2A4AA8] to-[#1E3988] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-[#1E3988] rounded-full flex items-center justify-center shadow-md">
                  <ChatbotIcon size={40} />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-white border-2 border-[#1E3988] rounded-full"></span>
              </div>
              <div>
                <h3 className="font-bold text-base">Design House India</h3>
                <p className="text-xs text-green-300 flex items-center gap-2 font-medium">
                  <span className="relative flex h-2 w-2">
                    {/* Outer pulse ring */}
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>

                    {/* Solid dot */}
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  Online
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="hover:bg-[#152B6B]/50 p-2 rounded-lg transition"
                aria-label={isMinimized ? 'Maximize' : 'Minimize'}
              >
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${isMinimized ? 'rotate-180' : ''
                    }`}
                />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-[#152B6B]/50 p-2 rounded-lg transition"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'
                      } animate-fadeIn`}
                  >
                    {message.sender === 'bot' && (
                      <div className="w-8 h-8 bg-gradient-to-br from-[#1E3988] to-[#152B6B] rounded-full flex items-center justify-center mr-2 flex-shrink-0 shadow-sm">
                        <ChatbotIcon size={20} />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm whitespace-pre-line ${message.sender === 'user'
                        ? 'bg-gradient-to-r from-[#1E3988] to-[#152B6B] text-white rounded-br-none'
                        : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                        }`}
                    >
                      <p className="text-sm leading-relaxed">{message.text}</p>
                      <span className="text-xs opacity-70 mt-1 block">
                        {message.timestamp.toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#1E3988] to-[#152B6B] rounded-full flex items-center justify-center mr-2">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.29L2 22l5.71-.97C9 21.64 10.46 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.38 0-2.68-.31-3.86-.85l-.28-.14-2.86.49.49-2.86-.14-.28A7.94 7.94 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
                      </svg>
                    </div>
                    <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-none shadow-sm border border-gray-200">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-[#1E3988] rounded-full animate-bounce"></span>
                        <span className="w-2 h-2 bg-[#1E3988] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                        <span className="w-2 h-2 bg-[#1E3988] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Replies */}
                {showQuickReplies && !isTyping && (
                  <div className="space-y-2 pt-2">
                    <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
                      Quick questions:
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {portfolioQuestions.map((reply, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickReply(reply)}
                          className="text-left px-4 py-2.5 bg-white border-2 border-[#1E3988] text-[#1E3988] rounded-xl text-sm font-medium hover:bg-blue-50 transition-all shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95"
                        >
                          {reply.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-200 relative">

                {/* Emoji Picker */}
                {showEmojiPicker && (
                  <div className="absolute bottom-24 left-4 z-50">
                    <EmojiPicker
                      onEmojiClick={handleEmojiClick}
                      height={250}
                      width={300}
                      searchDisabled={true}
                      skinTonesDisabled
                      previewConfig={{ showPreview: false }}
                      categories={[]}
                    />
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message…"
                    className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#1E3988] text-sm"
                  />

                  {/* Emoji Button */}
                  <button
                    type="button"
                    onClick={() => setShowEmojiPicker((prev) => !prev)}
                    className="p-2 text-gray-400 hover:text-[#1E3988] hover:bg-blue-50 rounded-xl transition"
                  >
                    <Smile className="w-5 h-5" />
                  </button>

                  {/* Send Button */}
                  <button
                    type="button"
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim()}
                    className={`p-2 rounded-xl transition shadow-sm ${inputValue.trim()
                      ? "bg-gradient-to-r from-[#1E3988] to-[#152B6B] text-white"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      }`}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Custom Animations */}
      <style>{`
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(20deg); }
          75% { transform: rotate(-20deg); }
        }
        .animate-wave {
          animation: wave 1s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default EnhancedChatbot;