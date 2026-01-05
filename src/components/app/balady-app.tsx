'use client';

import React, { useState } from 'react';
import { LanguageProvider } from '@/lib/language-context';
import { Navigation, Screen } from '@/components/navigation/navigation';
import { AIAssistant } from '@/components/ai/ai-assistant';
import { DashboardScreen } from '@/components/screens/dashboard-screen';
import { DataManagementScreen } from '@/components/screens/data-management-screen';
import { LicensesScreen } from '@/components/screens/licenses-screen';
import { AnalyticsScreen } from '@/components/screens/analytics-screen';
import { CompetitorsScreen } from '@/components/screens/competitors-screen';
import { LocationsScreen } from '@/components/screens/locations-screen';
import { ComplianceScreen } from '@/components/screens/compliance-screen';
import { ServicesScreen } from '@/components/screens/services-screen';
import { ProfileScreen } from '@/components/screens/profile-screen';

function AppContent() {
    const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
    const [selectedBranchId, setSelectedBranchId] = useState<string | undefined>();
    const [showConfirmBanner, setShowConfirmBanner] = useState(true);

    const handleBranchSelect = (branchId: string) => {
        setSelectedBranchId(branchId);
        setCurrentScreen('data');
    };

    const handleConfirmBannerClick = () => {
        setCurrentScreen('profile');
        setShowConfirmBanner(false);
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case 'dashboard':
                return <DashboardScreen onBranchSelect={handleBranchSelect} />;
            case 'data':
                return <DataManagementScreen selectedBranchId={selectedBranchId} />;
            case 'licenses':
                return <LicensesScreen />;
            case 'analytics':
                return <AnalyticsScreen />;
            case 'competitors':
                return <CompetitorsScreen />;
            case 'locations':
                return <LocationsScreen />;
            case 'compliance':
                return <ComplianceScreen />;
            case 'services':
                return <ServicesScreen />;
            case 'profile':
                return <ProfileScreen />;
            default:
                return <DashboardScreen onBranchSelect={handleBranchSelect} />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            {/* Background Pattern */}
            <div className="fixed inset-0 opacity-30 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-200 via-transparent to-transparent dark:from-blue-900/30" />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-white/50 to-transparent dark:from-slate-900/50" />
            </div>

            {/* Navigation */}
            <Navigation
                currentScreen={currentScreen}
                onScreenChange={setCurrentScreen}
                showConfirmBanner={showConfirmBanner}
                onConfirmBannerClick={handleConfirmBannerClick}
            />

            {/* Main Content */}
            <main className="relative z-10">
                {renderScreen()}
            </main>

            {/* AI Assistant */}
            <AIAssistant />
        </div>
    );
}

export default function BaladyApp() {
    return (
        <LanguageProvider>
            <AppContent />
        </LanguageProvider>
    );
}
