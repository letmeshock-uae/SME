'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Camera, MapPin, Upload, Check, RefreshCw } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass';
import { MapView } from '@/components/map/map-view';
import { useLanguage } from '@/lib/language-context';
import { organization, Branch } from '@/lib/data';
import { cn } from '@/lib/utils';

interface DataManagementScreenProps {
    selectedBranchId?: string;
}

export function DataManagementScreen({ selectedBranchId }: DataManagementScreenProps) {
    const { t, language, isRTL } = useLanguage();
    const [activeBranch, setActiveBranch] = useState<string>(
        selectedBranchId || organization.branches[0].id
    );
    const [isAdjustingLocation, setIsAdjustingLocation] = useState(false);

    const branch = organization.branches.find((b) => b.id === activeBranch) || organization.branches[0];

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('dataManagement')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Manage your branch locations and photos'
                        : 'إدارة مواقع وصور الفروع'}
                </p>
            </motion.div>

            {/* Branch Selector */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <GlassCard className="p-1">
                    <div className="flex gap-1 overflow-x-auto">
                        {organization.branches.map((b) => (
                            <button
                                key={b.id}
                                onClick={() => setActiveBranch(b.id)}
                                className={cn(
                                    'flex-1 min-w-fit px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap',
                                    activeBranch === b.id
                                        ? 'bg-primary text-primary-foreground'
                                        : 'hover:bg-white/10'
                                )}
                            >
                                {language === 'en' ? b.name.split(' - ')[1] : b.nameAr.split(' - ')[1]}
                            </button>
                        ))}
                    </div>
                </GlassCard>
            </motion.div>

            {/* Map Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm">
                        {language === 'en' ? 'Location' : 'الموقع'}
                    </h3>
                    <button
                        onClick={() => setIsAdjustingLocation(!isAdjustingLocation)}
                        className={cn(
                            'text-sm font-medium flex items-center gap-1',
                            isAdjustingLocation ? 'text-green-500' : 'text-primary'
                        )}
                    >
                        {isAdjustingLocation ? (
                            <>
                                <Check className="w-4 h-4" />
                                {language === 'en' ? 'Done' : 'تم'}
                            </>
                        ) : (
                            <>
                                <MapPin className="w-4 h-4" />
                                {t('adjustLocation')}
                            </>
                        )}
                    </button>
                </div>
                <GlassCard className="h-64 overflow-hidden p-1 relative">
                    <MapView
                        branches={[branch]}
                        selectedBranchId={activeBranch}
                        center={branch.coordinates}
                        zoom={16}
                    />
                    {isAdjustingLocation && (
                        <div className="absolute inset-0 border-4 border-primary/50 rounded-2xl pointer-events-none">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <MapPin className="w-8 h-8 text-primary animate-bounce" />
                            </div>
                        </div>
                    )}
                </GlassCard>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                    {language === 'en'
                        ? 'Drag the marker to adjust entrance location'
                        : 'اسحب العلامة لتعديل موقع المدخل'}
                </p>
            </motion.div>

            {/* Data Completeness */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <GlassCard className="p-4">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-sm">{t('dataCompleteness')}</h3>
                        <span
                            className={cn(
                                'text-sm font-bold',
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
                </GlassCard>
            </motion.div>

            {/* Photos Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <h3 className="font-semibold text-sm mb-3">
                    {language === 'en' ? 'Branch Photos' : 'صور الفرع'}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                    {/* Entrance Photo */}
                    <GlassCard className="overflow-hidden">
                        <div className="aspect-video relative">
                            <img
                                src={branch.entrancePhoto}
                                alt="Entrance"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-2 left-2 right-2">
                                <p className="text-white text-xs font-medium">{t('entrance')}</p>
                            </div>
                        </div>
                        <div className="p-3">
                            <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg glass-subtle text-sm font-medium">
                                <RefreshCw className="w-4 h-4" />
                                {t('updatePhoto')}
                            </button>
                        </div>
                    </GlassCard>

                    {/* Signboard Photo */}
                    <GlassCard className="overflow-hidden">
                        <div className="aspect-video relative">
                            <img
                                src={branch.signboardPhoto}
                                alt="Signboard"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-2 left-2 right-2">
                                <p className="text-white text-xs font-medium">{t('signboard')}</p>
                            </div>
                            {branch.dataCompleteness < 90 && (
                                <div className="absolute top-2 right-2">
                                    <span className="px-2 py-0.5 bg-yellow-500/90 text-white text-[10px] font-medium rounded-full">
                                        {language === 'en' ? 'Update Required' : 'يتطلب التحديث'}
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="p-3">
                            <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
                                <Upload className="w-4 h-4" />
                                {t('uploadPhoto')}
                            </button>
                        </div>
                    </GlassCard>
                </div>
            </motion.div>

            {/* Branch Details */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <GlassCard className="p-4">
                    <h3 className="font-semibold text-sm mb-4">
                        {language === 'en' ? 'Branch Information' : 'معلومات الفرع'}
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                            <span className="text-sm text-muted-foreground">{t('category')}</span>
                            <span className="text-sm font-medium">
                                {language === 'en' ? branch.category : branch.categoryAr}
                            </span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                            <span className="text-sm text-muted-foreground">{t('operatingHours')}</span>
                            <span className="text-sm font-medium">{branch.operatingHours}</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-white/10">
                            <span className="text-sm text-muted-foreground">{t('phone')}</span>
                            <span className="text-sm font-medium">{branch.phone}</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-muted-foreground">{t('address')}</span>
                            <span className="text-sm font-medium text-right max-w-[60%]">
                                {language === 'en' ? branch.address : branch.addressAr}
                            </span>
                        </div>
                    </div>
                    <button className="w-full mt-4 py-2.5 rounded-xl glass-subtle text-sm font-medium">
                        {t('edit')}
                    </button>
                </GlassCard>
            </motion.div>

            {/* AI Insight */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <GlassCard className="p-4 border-l-4 border-l-yellow-500">
                    <div className="flex items-start gap-3">
                        <span className="text-lg">⚠️</span>
                        <div>
                            <h4 className="font-medium text-sm">
                                {language === 'en' ? 'Data Update Needed' : 'تحديث البيانات مطلوب'}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                                {language === 'en'
                                    ? 'The signboard photo for this branch was last updated 6 months ago. Recent inspections require photos to be current. Please upload a new photo.'
                                    : 'تم تحديث صورة اللافتة لهذا الفرع آخر مرة قبل 6 أشهر. تتطلب التفتيشات الأخيرة أن تكون الصور حديثة. يرجى رفع صورة جديدة.'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
