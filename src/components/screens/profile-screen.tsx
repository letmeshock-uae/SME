'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, User, FileText, Phone, Mail, MapPin, ChevronRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/glass';
import { useLanguage } from '@/lib/language-context';
import { organization } from '@/lib/data';
import { cn } from '@/lib/utils';

export function ProfileScreen() {
    const { t, language, isRTL } = useLanguage();

    return (
        <div className="pt-36 pb-32 px-4 space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h2 className="text-xl font-semibold mb-2">{t('profile')}</h2>
                <p className="text-sm text-muted-foreground">
                    {language === 'en'
                        ? 'Organization and branch information'
                        : 'معلومات المنظمة والفروع'}
                </p>
            </motion.div>

            {/* Organization Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <GlassCard className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-2xl font-bold">
                            ☕
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">
                                {language === 'en' ? organization.name : organization.nameAr}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                {language === 'en'
                                    ? organization.legalEntity
                                    : organization.legalEntityAr}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between py-3 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <FileText className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm">{t('crNumber')}</span>
                            </div>
                            <span className="text-sm font-medium">{organization.crNumber}</span>
                        </div>
                        <div className="flex items-center justify-between py-3 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <FileText className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm">{t('vatNumber')}</span>
                            </div>
                            <span className="text-sm font-medium">{organization.vatNumber}</span>
                        </div>
                        <div className="flex items-center justify-between py-3">
                            <div className="flex items-center gap-3">
                                <Building2 className="w-5 h-5 text-muted-foreground" />
                                <span className="text-sm">{t('branches')}</span>
                            </div>
                            <span className="text-sm font-medium">{organization.branches.length}</span>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>

            {/* Linked Persons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h3 className="font-semibold text-sm mb-3">{t('linkedPersons')}</h3>
                <div className="space-y-3">
                    {organization.linkedPersons.map((person) => (
                        <GlassCard key={person.id} className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium">
                                    {(language === 'en' ? person.name : person.nameAr)
                                        .split(' ')
                                        .map((n) => n[0])
                                        .join('')
                                        .slice(0, 2)}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-sm">
                                        {language === 'en' ? person.name : person.nameAr}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {language === 'en' ? person.role : person.roleAr}
                                    </p>
                                </div>
                                <ChevronRight
                                    className={cn('w-5 h-5 text-muted-foreground', isRTL && 'rotate-180')}
                                />
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </motion.div>

            {/* Branches */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <h3 className="font-semibold text-sm mb-3">{t('branchDetails')}</h3>
                <div className="space-y-3">
                    {organization.branches.map((branch) => (
                        <GlassCard key={branch.id} className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                                    <img
                                        src={branch.signboardPhoto}
                                        alt={branch.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-sm">
                                        {language === 'en' ? branch.name : branch.nameAr}
                                    </h4>

                                    <div className="mt-2 space-y-1.5">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                                            <p className="text-xs text-muted-foreground truncate">
                                                {language === 'en' ? branch.address : branch.addressAr}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                                            <p className="text-xs text-muted-foreground">{branch.phone}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 mt-2">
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
                                            {branch.operatingHours}
                                        </span>
                                    </div>
                                </div>
                                <ChevronRight
                                    className={cn('w-5 h-5 text-muted-foreground flex-shrink-0', isRTL && 'rotate-180')}
                                />
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </motion.div>

            {/* AI Insight */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <GlassCard className="p-4 border-l-4 border-l-blue-500">
                    <div className="flex items-start gap-3">
                        <span className="text-lg">ℹ️</span>
                        <div>
                            <h4 className="font-medium text-sm">
                                {language === 'en' ? 'Profile Status' : 'حالة الملف'}
                            </h4>
                            <p className="text-xs text-muted-foreground mt-1">
                                {language === 'en'
                                    ? 'Your organization profile is 92% complete. Update the entrance photo for Al-Malqa branch and add emergency contact information to reach 100%.'
                                    : 'ملف منظمتك مكتمل بنسبة 92%. قم بتحديث صورة المدخل لفرع الملقا وأضف معلومات الاتصال الطارئ للوصول إلى 100%.'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
