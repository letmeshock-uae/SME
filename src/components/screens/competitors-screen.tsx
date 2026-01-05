'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Star, DollarSign, MapPin } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass';
import { MapView } from '@/components/map/map-view';
import { useLanguage } from '@/lib/language-context';
import { organization, competitors } from '@/lib/data';
import { cn } from '@/lib/utils';

export function CompetitorsScreen() {
    const { t, language, isRTL } = useLanguage();

    const avgCompetitorRating =
        competitors.reduce((sum, c) => sum + c.rating, 0) / competitors.length;
    const ourAvgRating =
        organization.branches.reduce((sum, b) => sum + b.rating, 0) /
        organization.branches.length;

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('competitors')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Nearby cafés in the same price category'
                        : 'المقاهي القريبة في نفس فئة السعر'}
                </p>
            </motion.div>

            {/* Comparison Overview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 gap-3"
            >
                <GlassCard className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">
                        {language === 'en' ? 'Your Average Rating' : 'متوسط تقييمك'}
                    </p>
                    <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold">{ourAvgRating.toFixed(1)}</p>
                        <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    </div>
                    {ourAvgRating > avgCompetitorRating && (
                        <p className="text-xs text-green-500 mt-1">
                            {language === 'en'
                                ? `+${(ourAvgRating - avgCompetitorRating).toFixed(1)} vs competitors`
                                : `+${(ourAvgRating - avgCompetitorRating).toFixed(1)} مقارنة بالمنافسين`}
                        </p>
                    )}
                </GlassCard>
                <GlassCard className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">
                        {language === 'en' ? 'Competitors Nearby' : 'المنافسون القريبون'}
                    </p>
                    <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold">{competitors.length}</p>
                        <Users className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                        {language === 'en' ? 'Within 1km radius' : 'ضمن نطاق 1 كم'}
                    </p>
                </GlassCard>
            </motion.div>

            {/* Map with Competitors */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <GlassCard className="h-64 overflow-hidden p-1">
                    <MapView
                        branches={organization.branches}
                        competitors={competitors}
                        showCompetitors={true}
                        center={[24.7136, 46.6753]}
                        zoom={13}
                    />
                </GlassCard>
                <div className="flex items-center justify-center gap-4 mt-3">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                        <span className="text-xs text-muted-foreground">
                            {language === 'en' ? 'Your Branches' : 'فروعك'}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <span className="text-xs text-muted-foreground">
                            {language === 'en' ? 'Competitors' : 'المنافسون'}
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Competitor Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-3"
            >
                <h3 className="font-semibold text-sm">{t('competitorAnalysis')}</h3>
                {competitors.map((competitor) => (
                    <GlassCard key={competitor.id} className="p-4">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <h4 className="font-medium text-sm">
                                    {language === 'en' ? competitor.name : competitor.nameAr}
                                </h4>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    {competitor.category}
                                </p>
                            </div>
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                <span className="font-medium">{competitor.rating}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 mt-3">
                            <div className="flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">
                                    {competitor.distance} {t('km')}
                                </span>
                            </div>
                            <div className="flex items-center gap-1">
                                <DollarSign className="w-3.5 h-3.5 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">
                                    {'$'.repeat(competitor.priceLevel)}
                                </span>
                            </div>
                        </div>

                        {/* Rating Comparison Bar */}
                        <div className="mt-3">
                            <div className="flex items-center justify-between text-xs mb-1">
                                <span className="text-muted-foreground">
                                    {language === 'en' ? 'Rating vs You' : 'التقييم مقارنة بك'}
                                </span>
                                <span
                                    className={cn(
                                        'font-medium',
                                        ourAvgRating > competitor.rating
                                            ? 'text-green-500'
                                            : 'text-red-500'
                                    )}
                                >
                                    {ourAvgRating > competitor.rating ? '+' : ''}
                                    {(ourAvgRating - competitor.rating).toFixed(1)}
                                </span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                    className={cn(
                                        'h-full rounded-full',
                                        ourAvgRating > competitor.rating
                                            ? 'bg-green-500'
                                            : 'bg-red-500'
                                    )}
                                    style={{
                                        width: `${Math.abs(
                                            ((ourAvgRating - competitor.rating) / 5) * 100 + 50
                                        )}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </motion.div>

            {/* AI Insight */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <GlassCard className="p-4 border-l-4 border-l-blue-500">
                    <div className="flex items-start gap-3">
                        <span className="text-lg">💡</span>
                        <div>
                            <h4 className="font-medium text-sm">
                                {language === 'en' ? 'Competitive Insight' : 'رؤية تنافسية'}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                                {language === 'en'
                                    ? 'Your cafés outperform 75% of nearby competitors in customer ratings. Focus on maintaining service quality in the Olaya branch which drives most positive reviews.'
                                    : 'مقاهيك تتفوق على 75% من المنافسين القريبين في تقييمات العملاء. ركز على الحفاظ على جودة الخدمة في فرع العليا الذي يجلب معظم التقييمات الإيجابية.'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
