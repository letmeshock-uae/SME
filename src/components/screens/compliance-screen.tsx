'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, AlertTriangle, XCircle, Calendar, Clock } from 'lucide-react';
import { GlassCard, StatusBadge } from '@/components/ui/glass';
import { useLanguage } from '@/lib/language-context';
import { organization } from '@/lib/data';
import { cn } from '@/lib/utils';

export function ComplianceScreen() {
    const { t, language, isRTL } = useLanguage();

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return new Intl.DateTimeFormat(language === 'ar' ? 'ar-SA' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(date);
    };

    // Aggregate compliance data
    const allCompliance = organization.branches.flatMap((branch) =>
        branch.complianceHistory.map((record) => ({
            ...record,
            branchName: language === 'en' ? branch.name : branch.nameAr,
            branchId: branch.id,
        }))
    );

    const passedCount = allCompliance.filter((c) => c.status === 'passed').length;
    const warningCount = allCompliance.filter((c) => c.status === 'warning').length;
    const violationCount = allCompliance.filter((c) => c.status === 'violation').length;

    const riskLevel =
        violationCount > 0 ? 'high' : warningCount > 0 ? 'medium' : 'low';

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('compliance')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Inspection history and compliance status'
                        : 'سجل التفتيش وحالة الامتثال'}
                </p>
            </motion.div>

            {/* Risk Assessment */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <GlassCard
                    className={cn(
                        'p-4',
                        riskLevel === 'low' && 'border-l-4 border-l-green-500',
                        riskLevel === 'medium' && 'border-l-4 border-l-yellow-500',
                        riskLevel === 'high' && 'border-l-4 border-l-red-500'
                    )}
                >
                    <div className="flex items-center gap-4">
                        <div
                            className={cn(
                                'w-14 h-14 rounded-2xl flex items-center justify-center',
                                riskLevel === 'low' && 'bg-green-500/15',
                                riskLevel === 'medium' && 'bg-yellow-500/15',
                                riskLevel === 'high' && 'bg-red-500/15'
                            )}
                        >
                            <Shield
                                className={cn(
                                    'w-7 h-7',
                                    riskLevel === 'low' && 'text-green-500',
                                    riskLevel === 'medium' && 'text-yellow-500',
                                    riskLevel === 'high' && 'text-red-500'
                                )}
                            />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{t('riskAssessment')}</p>
                            <p
                                className={cn(
                                    'text-xl font-bold',
                                    riskLevel === 'low' && 'text-green-500',
                                    riskLevel === 'medium' && 'text-yellow-500',
                                    riskLevel === 'high' && 'text-red-500'
                                )}
                            >
                                {riskLevel === 'low' && t('lowRisk')}
                                {riskLevel === 'medium' && t('mediumRisk')}
                                {riskLevel === 'high' && t('highRisk')}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>

            {/* Status Overview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-3 gap-3"
            >
                <GlassCard className="p-4 text-center">
                    <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{passedCount}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t('passed')}</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                    <AlertTriangle className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{warningCount}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t('warning')}</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                    <XCircle className="w-6 h-6 text-red-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold">{violationCount}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t('violations')}</p>
                </GlassCard>
            </motion.div>

            {/* Upcoming Inspections */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <h3 className="font-semibold text-sm mb-3">{t('upcomingInspections')}</h3>
                <GlassCard className="p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-blue-500" />
                        </div>
                        <div className="flex-1">
                            <p className="font-medium text-sm">
                                {language === 'en' ? 'Health Inspection' : 'تفتيش صحي'}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {language === 'en'
                                    ? 'Diplomatic Quarter Branch'
                                    : 'فرع الحي الدبلوماسي'}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-medium">
                                {language === 'en' ? 'Jan 15, 2025' : '15 يناير 2025'}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {language === 'en' ? 'In 17 days' : 'بعد 17 يوم'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>

            {/* Inspection History */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <h3 className="font-semibold text-sm mb-3">{t('inspectionHistory')}</h3>
                <div className="space-y-3">
                    {allCompliance
                        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                        .map((record) => (
                            <GlassCard key={record.id} className="p-4">
                                <div className="flex items-start gap-3">
                                    <div
                                        className={cn(
                                            'w-10 h-10 rounded-xl flex items-center justify-center',
                                            record.status === 'passed' && 'bg-green-500/15',
                                            record.status === 'warning' && 'bg-yellow-500/15',
                                            record.status === 'violation' && 'bg-red-500/15'
                                        )}
                                    >
                                        {record.status === 'passed' && (
                                            <CheckCircle className="w-5 h-5 text-green-500" />
                                        )}
                                        {record.status === 'warning' && (
                                            <AlertTriangle className="w-5 h-5 text-yellow-500" />
                                        )}
                                        {record.status === 'violation' && (
                                            <XCircle className="w-5 h-5 text-red-500" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between">
                                            <div>
                                                <p className="font-medium text-sm">
                                                    {language === 'en' ? record.type : record.typeAr}
                                                </p>
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    {record.branchName}
                                                </p>
                                            </div>
                                            <StatusBadge status={record.status}>
                                                {t(record.status)}
                                            </StatusBadge>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-2">
                                            {language === 'en' ? record.notes : record.notesAr}
                                        </p>
                                        <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                                            <Clock className="w-3 h-3" />
                                            {formatDate(record.date)}
                                        </div>
                                    </div>
                                </div>
                            </GlassCard>
                        ))}
                </div>
            </motion.div>

            {/* AI Insight */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <GlassCard className="p-4 border-l-4 border-l-green-500">
                    <div className="flex items-start gap-3">
                        <span className="text-lg">✓</span>
                        <div>
                            <h4 className="font-medium text-sm">
                                {language === 'en' ? 'Compliance Status' : 'حالة الامتثال'}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                                {language === 'en'
                                    ? 'All your branches are maintaining good compliance standards. The signboard photo issue at Al-Malqa has been noted but is not a critical violation. Update it within 30 days to avoid penalties.'
                                    : 'جميع فروعك تحافظ على معايير امتثال جيدة. مشكلة صورة اللافتة في الملقا تم ملاحظتها لكنها ليست مخالفة حرجة. قم بتحديثها خلال 30 يوماً لتجنب العقوبات.'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
