'use client';

import React from 'react';
import { Star, CheckCircle, Database, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { GlassCard, KPICard, InsightCard } from '@/components/ui/glass';
import { MapView } from '@/components/map/map-view';
import { useLanguage } from '@/lib/language-context';
import { organization, aiInsights } from '@/lib/data';
import { cn } from '@/lib/utils';

interface DashboardScreenProps {
    onBranchSelect: (branchId: string) => void;
}

export function DashboardScreen({ onBranchSelect }: DashboardScreenProps) {
    const { t, language, isRTL } = useLanguage();

    // Calculate aggregate metrics
    const avgRating =
        organization.branches.reduce((sum, b) => sum + b.rating, 0) /
        organization.branches.length;
    const avgCompleteness =
        organization.branches.reduce((sum, b) => sum + b.dataCompleteness, 0) /
        organization.branches.length;
    const passedCompliance = organization.branches.filter(
        (b) => b.complianceHistory[0]?.status === 'passed'
    ).length;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            {/* Organization Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <GlassCard className="p-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-xl font-bold">
                            ☕
                        </div>
                        <div className="flex-1">
                            <h2 className="font-semibold text-lg">
                                {language === 'en' ? organization.name : organization.nameAr}
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                {organization.branches.length} {t('branches')}
                            </p>
                        </div>
                        <button className="p-2 rounded-xl hover:bg-white/10 transition-colors">
                            <ArrowRight className={cn('w-5 h-5', isRTL && 'rotate-180')} />
                        </button>
                    </div>
                </GlassCard>
            </motion.div>

            {/* KPI Cards */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-3 gap-3"
            >
                <motion.div variants={item}>
                    <KPICard
                        title={t('rating')}
                        value={avgRating.toFixed(1)}
                        icon={<Star className="w-5 h-5" />}
                        trend="up"
                        trendValue="+0.2"
                    />
                </motion.div>
                <motion.div variants={item}>
                    <KPICard
                        title={t('completeness')}
                        value={`${Math.round(avgCompleteness)}%`}
                        icon={<Database className="w-5 h-5" />}
                        trend="neutral"
                        trendValue="0%"
                    />
                </motion.div>
                <motion.div variants={item}>
                    <KPICard
                        title={t('compliance')}
                        value={`${passedCompliance}/${organization.branches.length}`}
                        icon={<CheckCircle className="w-5 h-5" />}
                        trend="up"
                        trendValue="100%"
                    />
                </motion.div>
            </motion.div>

            {/* Map Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{t('yourLocations')}</h3>
                    <button className="text-sm text-primary font-medium">
                        {t('viewAll')}
                    </button>
                </div>
                <GlassCard className="h-64 overflow-hidden p-1">
                    <MapView
                        branches={organization.branches}
                        onBranchSelect={onBranchSelect}
                    />
                </GlassCard>
            </motion.div>

            {/* Branch Cards */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-3"
            >
                {organization.branches.map((branch) => (
                    <button
                        key={branch.id}
                        onClick={() => onBranchSelect(branch.id)}
                        className="w-full text-left"
                    >
                        <GlassCard className="p-4 hover:bg-white/30 transition-all">
                            <div className="flex items-start gap-3">
                                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                                    <img
                                        src={branch.signboardPhoto}
                                        alt={branch.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <h4 className="font-medium text-sm truncate">
                                            {language === 'en' ? branch.name : branch.nameAr}
                                        </h4>
                                        <div className="flex items-center gap-1 flex-shrink-0">
                                            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                                            <span className="text-sm font-medium">{branch.rating}</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                                        {language === 'en' ? branch.address : branch.addressAr}
                                    </p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <span
                                            className={cn(
                                                'text-xs px-2 py-0.5 rounded-full',
                                                branch.license.status === 'active' &&
                                                'bg-green-500/15 text-green-600',
                                                branch.license.status === 'pending' &&
                                                'bg-yellow-500/15 text-yellow-600',
                                                branch.license.status === 'expired' &&
                                                'bg-red-500/15 text-red-600'
                                            )}
                                        >
                                            {t(branch.license.status)}
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                            {branch.dataCompleteness}% {t('completeness')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </button>
                ))}
            </motion.div>

            {/* AI Insights */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{t('aiInsights')}</h3>
                    <button className="text-sm text-primary font-medium">
                        {t('viewAll')}
                    </button>
                </div>
                <div className="space-y-3">
                    {aiInsights.slice(0, 3).map((insight) => (
                        <InsightCard
                            key={insight.id}
                            type={insight.type}
                            title={language === 'en' ? insight.title : insight.titleAr}
                            message={language === 'en' ? insight.message : insight.messageAr}
                            actionLabel={
                                insight.actionLabel
                                    ? language === 'en'
                                        ? insight.actionLabel
                                        : insight.actionLabelAr
                                    : undefined
                            }
                        />
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
