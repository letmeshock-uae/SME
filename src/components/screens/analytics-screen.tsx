'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Star, MessageSquare, BarChart3 } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass';
import { useLanguage } from '@/lib/language-context';
import { organization } from '@/lib/data';
import { cn } from '@/lib/utils';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    Tooltip,
} from 'recharts';

// Mock chart data
const ratingTrendData = [
    { month: 'Jul', rating: 4.2 },
    { month: 'Aug', rating: 4.3 },
    { month: 'Sep', rating: 4.4 },
    { month: 'Oct', rating: 4.5 },
    { month: 'Nov', rating: 4.6 },
    { month: 'Dec', rating: 4.7 },
];

const reviewVolumeData = [
    { month: 'Jul', reviews: 45 },
    { month: 'Aug', reviews: 52 },
    { month: 'Sep', reviews: 48 },
    { month: 'Oct', reviews: 61 },
    { month: 'Nov', reviews: 58 },
    { month: 'Dec', reviews: 72 },
];

const branchComparisonData = [
    { name: 'Olaya', rating: 4.7, reviews: 324 },
    { name: 'DQ', rating: 4.5, reviews: 189 },
    { name: 'Malqa', rating: 4.2, reviews: 156 },
];

export function AnalyticsScreen() {
    const { t, language, isRTL } = useLanguage();
    const [selectedPeriod, setSelectedPeriod] = useState<'month' | '3months' | 'year'>('3months');

    const totalReviews = organization.branches.reduce((sum, b) => sum + b.reviewCount, 0);
    const avgRating =
        organization.branches.reduce((sum, b) => sum + b.rating, 0) /
        organization.branches.length;

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('analytics')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Service quality and performance insights'
                        : 'رؤى جودة الخدمة والأداء'}
                </p>
            </motion.div>

            {/* Period Selector */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <GlassCard className="p-1 flex gap-1">
                    {[
                        { key: 'month' as const, label: t('thisMonth') },
                        { key: '3months' as const, label: t('last3Months') },
                        { key: 'year' as const, label: t('thisYear') },
                    ].map(({ key, label }) => (
                        <button
                            key={key}
                            onClick={() => setSelectedPeriod(key)}
                            className={cn(
                                'flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all',
                                selectedPeriod === key
                                    ? 'bg-primary text-primary-foreground'
                                    : 'hover:bg-white/10'
                            )}
                        >
                            {label}
                        </button>
                    ))}
                </GlassCard>
            </motion.div>

            {/* Overview Stats */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-2 gap-3"
            >
                <GlassCard className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-xs text-muted-foreground">{t('rating')}</span>
                    </div>
                    <p className="text-2xl font-bold">{avgRating.toFixed(1)}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-green-500">+0.3</span>
                    </div>
                </GlassCard>
                <GlassCard className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                        <MessageSquare className="w-4 h-4 text-blue-500" />
                        <span className="text-xs text-muted-foreground">{t('reviews')}</span>
                    </div>
                    <p className="text-2xl font-bold">{totalReviews}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3 text-green-500" />
                        <span className="text-xs text-green-500">+12%</span>
                    </div>
                </GlassCard>
            </motion.div>

            {/* Rating Trend Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <GlassCard className="p-4">
                    <h3 className="font-semibold text-sm mb-4">{t('ratingTrend')}</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={ratingTrendData}>
                                <defs>
                                    <linearGradient id="colorRating" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#007AFF" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#007AFF" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                                <XAxis
                                    dataKey="month"
                                    tick={{ fontSize: 10, fill: '#8e8e93' }}
                                    axisLine={false}
                                    tickLine={false}
                                    reversed={isRTL}
                                />
                                <YAxis
                                    domain={[4, 5]}
                                    tick={{ fontSize: 10, fill: '#8e8e93' }}
                                    axisLine={false}
                                    tickLine={false}
                                    orientation={isRTL ? 'right' : 'left'}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(255,255,255,0.9)',
                                        border: 'none',
                                        borderRadius: 12,
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="rating"
                                    stroke="#007AFF"
                                    strokeWidth={2}
                                    fill="url(#colorRating)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </motion.div>

            {/* Review Volume Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <GlassCard className="p-4">
                    <h3 className="font-semibold text-sm mb-4">{t('reviewVolume')}</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={reviewVolumeData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                                <XAxis
                                    dataKey="month"
                                    tick={{ fontSize: 10, fill: '#8e8e93' }}
                                    axisLine={false}
                                    tickLine={false}
                                    reversed={isRTL}
                                />
                                <YAxis
                                    tick={{ fontSize: 10, fill: '#8e8e93' }}
                                    axisLine={false}
                                    tickLine={false}
                                    orientation={isRTL ? 'right' : 'left'}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: 'rgba(255,255,255,0.9)',
                                        border: 'none',
                                        borderRadius: 12,
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    }}
                                />
                                <Bar
                                    dataKey="reviews"
                                    fill="#34C759"
                                    radius={[4, 4, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </motion.div>

            {/* Branch Comparison */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <GlassCard className="p-4">
                    <h3 className="font-semibold text-sm mb-4">
                        {language === 'en' ? 'Branch Comparison' : 'مقارنة الفروع'}
                    </h3>
                    <div className="space-y-3">
                        {organization.branches.map((branch, index) => (
                            <div key={branch.id} className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium">
                                            {language === 'en' ? branch.name : branch.nameAr}
                                        </p>
                                        <div className="flex items-center gap-1">
                                            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                                            <span className="text-sm font-medium">{branch.rating}</span>
                                        </div>
                                    </div>
                                    <div className="mt-1.5 h-2 bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-primary to-blue-400 rounded-full"
                                            style={{ width: `${(branch.rating / 5) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </motion.div>

            {/* Data Completeness */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <GlassCard className="p-4">
                    <h3 className="font-semibold text-sm mb-4">{t('dataCompleteness')}</h3>
                    <div className="space-y-3">
                        {organization.branches.map((branch) => (
                            <div key={branch.id}>
                                <div className="flex items-center justify-between mb-1">
                                    <p className="text-sm">
                                        {language === 'en' ? branch.name : branch.nameAr}
                                    </p>
                                    <span
                                        className={cn(
                                            'text-sm font-medium',
                                            branch.dataCompleteness >= 90 && 'text-green-500',
                                            branch.dataCompleteness >= 70 &&
                                            branch.dataCompleteness < 90 &&
                                            'text-yellow-500',
                                            branch.dataCompleteness < 70 && 'text-red-500'
                                        )}
                                    >
                                        {branch.dataCompleteness}%
                                    </span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className={cn(
                                            'h-full rounded-full transition-all',
                                            branch.dataCompleteness >= 90 && 'bg-green-500',
                                            branch.dataCompleteness >= 70 &&
                                            branch.dataCompleteness < 90 &&
                                            'bg-yellow-500',
                                            branch.dataCompleteness < 70 && 'bg-red-500'
                                        )}
                                        style={{ width: `${branch.dataCompleteness}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
