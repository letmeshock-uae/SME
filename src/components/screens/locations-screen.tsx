'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, TrendingUp, Users, Zap, ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass';
import { MapView } from '@/components/map/map-view';
import { useLanguage } from '@/lib/language-context';
import { organization, heatmapData } from '@/lib/data';
import { cn } from '@/lib/utils';

export function LocationsScreen() {
    const { t, language, isRTL } = useLanguage();

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('locations')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Business location recommendations'
                        : 'توصيات مواقع الأعمال'}
                </p>
            </motion.div>

            {/* AI Recommendation Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 p-6">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-3">
                            <Zap className="w-5 h-5 text-white" />
                            <span className="text-white/80 text-sm">
                                {language === 'en' ? 'AI Recommendation' : 'توصية الذكاء الاصطناعي'}
                            </span>
                        </div>
                        <h3 className="text-white text-xl font-bold mb-2">
                            {language === 'en' ? 'Al-Aqiq District' : 'حي العقيق'}
                        </h3>
                        <p className="text-white/80 text-sm mb-4">
                            {language === 'en'
                                ? 'High demand area with minimal café competition. Estimated 40% higher foot traffic than your current Al-Malqa location.'
                                : 'منطقة طلب عالي مع منافسة مقاهي قليلة. حركة مرور أعلى بنسبة 40% من موقعك الحالي في الملقا.'}
                        </p>
                        <button className="bg-white/20 text-white px-4 py-2 rounded-xl text-sm font-medium backdrop-blur-sm border border-white/30">
                            {language === 'en' ? 'View Details' : 'عرض التفاصيل'}
                        </button>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12" />
                </div>
            </motion.div>

            {/* Heatmap */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm">
                        {language === 'en' ? 'Demand Heatmap' : 'خريطة حرارية للطلب'}
                    </h3>
                </div>
                <GlassCard className="h-64 overflow-hidden p-1">
                    <MapView
                        branches={organization.branches}
                        center={[24.7400, 46.6500]}
                        zoom={11}
                    />
                </GlassCard>
                <div className="flex items-center justify-center gap-4 mt-3">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="text-xs text-muted-foreground">{t('highDemand')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <span className="text-xs text-muted-foreground">{t('mediumDemand')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-xs text-muted-foreground">{t('lowDemand')}</span>
                    </div>
                </div>
            </motion.div>

            {/* Recommended Locations */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-3"
            >
                <h3 className="font-semibold text-sm">{t('locationRecommendation')}</h3>
                {heatmapData.map((point, index) => (
                    <GlassCard key={index} className="p-4">
                        <div className="flex items-start gap-3">
                            <div
                                className={cn(
                                    'w-10 h-10 rounded-xl flex items-center justify-center',
                                    point.demand === 'high' && 'bg-green-500/15',
                                    point.demand === 'medium' && 'bg-yellow-500/15',
                                    point.demand === 'low' && 'bg-red-500/15'
                                )}
                            >
                                <MapPin
                                    className={cn(
                                        'w-5 h-5',
                                        point.demand === 'high' && 'text-green-500',
                                        point.demand === 'medium' && 'text-yellow-500',
                                        point.demand === 'low' && 'text-red-500'
                                    )}
                                />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-medium text-sm">
                                        {language === 'en' ? `Area ${index + 1}` : `المنطقة ${index + 1}`}
                                    </h4>
                                    <span
                                        className={cn(
                                            'text-xs px-2 py-0.5 rounded-full',
                                            point.demand === 'high' && 'bg-green-500/15 text-green-600',
                                            point.demand === 'medium' && 'bg-yellow-500/15 text-yellow-600',
                                            point.demand === 'low' && 'bg-red-500/15 text-red-600'
                                        )}
                                    >
                                        {point.demand === 'high' && t('highDemand')}
                                        {point.demand === 'medium' && t('mediumDemand')}
                                        {point.demand === 'low' && t('lowDemand')}
                                    </span>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {language === 'en' ? point.recommendation : point.recommendationAr}
                                </p>
                                <div className="flex items-center gap-4 mt-3">
                                    <div className="flex items-center gap-1">
                                        <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground">
                                            {t('footTraffic')}: {Math.round(point.intensity * 100)}%
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Users className="w-3.5 h-3.5 text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground">
                                            {t('competition')}:{' '}
                                            {point.competition === 'high'
                                                ? language === 'en'
                                                    ? 'High'
                                                    : 'عالية'
                                                : point.competition === 'medium'
                                                    ? language === 'en'
                                                        ? 'Medium'
                                                        : 'متوسطة'
                                                    : language === 'en'
                                                        ? 'Low'
                                                        : 'منخفضة'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </motion.div>

            {/* Analysis Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <GlassCard className="p-4 border-l-4 border-l-blue-500">
                    <div className="flex items-start gap-3">
                        <span className="text-lg">📍</span>
                        <div>
                            <h4 className="font-medium text-sm">
                                {language === 'en' ? 'Location Analysis' : 'تحليل الموقع'}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                                {language === 'en'
                                    ? 'Our AI analyzed foot traffic patterns, demographic data, and competition density to identify optimal locations for your next café. The Al-Aqiq district shows the highest potential with 90% match to your target customer profile.'
                                    : 'حلل الذكاء الاصطناعي أنماط حركة المرور والبيانات الديموغرافية وكثافة المنافسة لتحديد المواقع المثالية لمقهاك القادم. يظهر حي العقيق أعلى إمكانية مع تطابق 90% مع ملف العميل المستهدف.'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
