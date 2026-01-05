'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, X, ChevronUp } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass';
import { useLanguage } from '@/lib/language-context';
import { cn } from '@/lib/utils';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

const aiResponses: Record<string, { en: string; ar: string }> = {
    default: {
        en: "I'm your AI business assistant. I can help you with license renewals, data updates, competitor analysis, and location recommendations. What would you like to know?",
        ar: "أنا مساعدك الذكي للأعمال. يمكنني مساعدتك في تجديد التراخيص وتحديث البيانات وتحليل المنافسين وتوصيات المواقع. ماذا تريد أن تعرف؟",
    },
    license: {
        en: "Your Al-Malqa branch license expires in 2 days. I recommend renewing it immediately to avoid any service disruption. The renewal process takes approximately 24-48 hours. Would you like me to guide you through the renewal process?",
        ar: "رخصة فرع الملقا تنتهي خلال يومين. أنصح بتجديدها فوراً لتجنب انقطاع الخدمة. تستغرق عملية التجديد حوالي 24-48 ساعة. هل تريد أن أرشدك خلال عملية التجديد؟",
    },
    rating: {
        en: "Your Olaya branch has the highest rating at 4.7 stars. The main positive factors are: excellent coffee quality (mentioned in 78% of reviews), friendly staff (65%), and comfortable ambiance (52%). To further improve, consider addressing the WiFi speed concerns mentioned in recent reviews.",
        ar: "فرع العليا لديه أعلى تقييم 4.7 نجوم. العوامل الإيجابية الرئيسية هي: جودة القهوة الممتازة (مذكورة في 78% من المراجعات)، الموظفون الودودون (65%)، والأجواء المريحة (52%). لتحسين أكثر، فكر في معالجة مخاوف سرعة الإنترنت المذكورة في المراجعات الأخيرة.",
    },
    location: {
        en: "Based on my analysis, the area near Al-Aqiq district shows high demand with low competition. Foot traffic analysis indicates 40% more potential customers compared to your current Al-Malqa location. Would you like me to show you a detailed heatmap analysis?",
        ar: "بناءً على تحليلي، منطقة حي العقيق تظهر طلباً عالياً مع منافسة منخفضة. تحليل حركة المرور يشير إلى 40% عملاء محتملين أكثر مقارنة بموقع الملقا الحالي. هل تريد أن أعرض لك تحليل خريطة حرارية مفصل؟",
    },
    compliance: {
        en: "All your branches are currently in good standing. The last health inspection for Olaya branch was on November 20, 2024, and passed with excellent remarks. The next scheduled inspection for Diplomatic Quarter branch is in January 2025.",
        ar: "جميع فروعك حالياً في وضع جيد. آخر تفتيش صحي لفرع العليا كان في 20 نوفمبر 2024، واجتاز بملاحظات ممتازة. التفتيش المجدول القادم لفرع الحي الدبلوماسي في يناير 2025.",
    },
};

function getAIResponse(input: string, language: 'en' | 'ar'): string {
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes('license') || lowerInput.includes('رخصة') || lowerInput.includes('renew')) {
        return aiResponses.license[language];
    }
    if (lowerInput.includes('rating') || lowerInput.includes('تقييم') || lowerInput.includes('review')) {
        return aiResponses.rating[language];
    }
    if (lowerInput.includes('location') || lowerInput.includes('موقع') || lowerInput.includes('recommend')) {
        return aiResponses.location[language];
    }
    if (lowerInput.includes('compliance') || lowerInput.includes('امتثال') || lowerInput.includes('inspection')) {
        return aiResponses.compliance[language];
    }

    return aiResponses.default[language];
}

export function AIAssistant() {
    const { t, language, isRTL } = useLanguage();
    const [isExpanded, setIsExpanded] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI thinking
        await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

        const aiMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: getAIResponse(input, language),
            timestamp: new Date(),
        };

        setIsTyping(false);
        setMessages((prev) => [...prev, aiMessage]);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="mx-4 mb-2"
                    >
                        <GlassCard variant="liquid" className="max-h-[60vh] flex flex-col">
                            {/* Header */}
                            <div className="flex items-center justify-between p-3 border-b border-white/10">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                        <Sparkles className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-sm">
                                            {language === 'en' ? 'AI Assistant' : 'المساعد الذكي'}
                                        </h3>
                                        <p className="text-xs text-muted-foreground">
                                            {language === 'en' ? 'Powered by Balady AI' : 'مدعوم من ذكاء بلدي'}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsExpanded(false)}
                                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-2 space-y-2 max-h-[40vh]">
                                {messages.length === 0 && (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center mx-auto mb-4">
                                            <Sparkles className="w-8 h-8 text-primary" />
                                        </div>
                                        <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                                            {language === 'en'
                                                ? 'Ask me anything about your business, licenses, or get recommendations.'
                                                : 'اسألني أي شيء عن عملك أو التراخيص أو احصل على توصيات.'}
                                        </p>
                                        <div className="flex flex-wrap gap-2 justify-center mt-4">
                                            {[
                                                { en: 'License status?', ar: 'حالة الرخصة؟' },
                                                { en: 'Rating trends', ar: 'اتجاهات التقييم' },
                                                { en: 'New location?', ar: 'موقع جديد؟' },
                                            ].map((suggestion, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setInput(suggestion[language])}
                                                    className="px-3 py-1.5 text-xs rounded-full glass-subtle hover:bg-white/30 transition-colors"
                                                >
                                                    {suggestion[language]}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {messages.map((message) => (
                                    <motion.div
                                        key={message.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={cn(
                                            'flex',
                                            message.role === 'user' ? 'justify-end' : 'justify-start'
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                'max-w-[85%] rounded-2xl px-4 py-3',
                                                message.role === 'user'
                                                    ? 'bg-primary text-primary-foreground rounded-br-sm'
                                                    : 'glass-subtle rounded-bl-sm'
                                            )}
                                        >
                                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                        </div>
                                    </motion.div>
                                ))}

                                {isTyping && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex justify-start"
                                    >
                                        <div className="glass-subtle rounded-2xl rounded-bl-sm px-4 py-3">
                                            <div className="flex gap-1">
                                                <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" />
                                                <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce delay-100" />
                                                <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce delay-200" />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>
                        </GlassCard>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Input Bar */}
            <div className="px-4 pb-4">
                <GlassCard variant="liquid" className="p-2">
                    <div className="flex items-center gap-2">
                        {!isExpanded && (
                            <button
                                onClick={() => setIsExpanded(true)}
                                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                            >
                                <ChevronUp className="w-5 h-5" />
                            </button>
                        )}
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                onFocus={() => setIsExpanded(true)}
                                placeholder={t('askAI')}
                                className={cn(
                                    'w-full bg-transparent px-4 py-2 text-sm placeholder:text-muted-foreground focus:outline-none',
                                    isRTL && 'text-right'
                                )}
                            />
                        </div>
                        <button
                            onClick={handleSend}
                            disabled={!input.trim()}
                            className={cn(
                                'p-2 rounded-full transition-all',
                                input.trim()
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground'
                            )}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
