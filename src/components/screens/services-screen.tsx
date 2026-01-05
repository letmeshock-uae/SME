'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Menu, Coins, GraduationCap, BarChart3, Sparkles, ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass';
import { useLanguage } from '@/lib/language-context';
import { bundleServices } from '@/lib/data';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    'menu': Menu,
    'coins': Coins,
    'graduation-cap': GraduationCap,
    'chart-bar': BarChart3,
};

export function ServicesScreen() {
    const { t, language, isRTL } = useLanguage();

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('services')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Partner services and bundles for your business'
                        : 'خدمات الشركاء والباقات لعملك'}
                </p>
            </motion.div>

            {/* Featured Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-blue-600 to-purple-600 p-6">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="w-5 h-5 text-white" />
                            <span className="text-white/80 text-sm">
                                {language === 'en' ? 'New' : 'جديد'}
                            </span>
                        </div>
                        <h3 className="text-white text-xl font-bold mb-2">
                            {language === 'en' ? 'Business Growth Bundle' : 'باقة نمو الأعمال'}
                        </h3>
                        <p className="text-white/80 text-sm mb-4">
                            {language === 'en'
                                ? 'Get Digital Menu + Analytics Pro at 30% off'
                                : 'احصل على القائمة الرقمية + التحليلات المتقدمة بخصم 30%'}
                        </p>
                        <button className="bg-white text-primary px-4 py-2 rounded-xl text-sm font-medium">
                            {t('learnMore')}
                        </button>
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12" />
                </div>
            </motion.div>

            {/* AI Recommendation */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <GlassCard className="p-4 border-l-4 border-l-purple-500">
                    <div className="flex items-start gap-3">
                        <span className="text-lg">🤖</span>
                        <div>
                            <h4 className="font-medium text-sm">
                                {language === 'en' ? 'AI Recommendation' : 'توصية الذكاء الاصطناعي'}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                                {language === 'en'
                                    ? 'Based on your café profile, the Digital Menu service could increase your customer engagement by 25% and reduce order errors by 40%.'
                                    : 'استناداً إلى ملف مقهاك، يمكن لخدمة القائمة الرقمية زيادة تفاعل العملاء بنسبة 25% وتقليل أخطاء الطلبات بنسبة 40%.'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>

            {/* Services Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
            >
                <h3 className="font-semibold text-sm">{t('bundleServices')}</h3>
                <div className="grid grid-cols-2 gap-3">
                    {bundleServices.map((service, index) => {
                        const Icon = iconMap[service.icon] || Menu;

                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                            >
                                <GlassCard className="p-4 h-full relative overflow-hidden">
                                    {service.recommended && (
                                        <div className="absolute top-2 right-2">
                                            <span className="px-2 py-0.5 text-[10px] font-medium bg-primary/15 text-primary rounded-full">
                                                {t('recommended')}
                                            </span>
                                        </div>
                                    )}
                                    <div
                                        className={cn(
                                            'w-12 h-12 rounded-xl flex items-center justify-center mb-3',
                                            service.recommended
                                                ? 'bg-gradient-to-br from-primary to-blue-600'
                                                : 'bg-muted'
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                'w-6 h-6',
                                                service.recommended ? 'text-white' : 'text-muted-foreground'
                                            )}
                                        />
                                    </div>
                                    <h4 className="font-medium text-sm">
                                        {language === 'en' ? service.name : service.nameAr}
                                    </h4>
                                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                        {language === 'en' ? service.description : service.descriptionAr}
                                    </p>
                                    <div className="flex items-center justify-between mt-3">
                                        <span className="text-sm font-bold text-primary">
                                            {language === 'en' ? service.price : service.priceAr}
                                        </span>
                                    </div>
                                </GlassCard>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Active Subscriptions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
            >
                <h3 className="font-semibold text-sm mb-3">
                    {language === 'en' ? 'Your Subscriptions' : 'اشتراكاتك'}
                </h3>
                <GlassCard className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                                <Coins className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="font-medium text-sm">
                                    {language === 'en' ? 'Tips Integration' : 'نظام البقشيش'}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {language === 'en' ? 'Active • Free' : 'نشط • مجاني'}
                                </p>
                            </div>
                        </div>
                        <ArrowRight className={cn('w-5 h-5 text-muted-foreground', isRTL && 'rotate-180')} />
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
