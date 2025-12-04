import React, { useState, useEffect } from 'react';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './components/screens/SplashScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { SignupScreen } from './components/screens/SignupScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { ServicesScreen } from './components/screens/ServicesScreen';
import { ServiceDetailScreen } from './components/screens/ServiceDetailScreen';
import { AppointmentSchedulingScreen } from './components/screens/AppointmentSchedulingScreen';
import { ResourceLibraryScreen } from './components/screens/ResourceLibraryScreen';
import { CommunityScreen } from './components/screens/CommunityScreen';
import { NotificationsScreen } from './components/screens/NotificationsScreen';
import { EmergencyScreen } from './components/screens/EmergencyScreen';
import { DonationsScreen } from './components/screens/DonationsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { FeedbackScreen } from './components/screens/FeedbackScreen';

type Screen = 
  | 'splash'
  | 'login'
  | 'signup'
  | 'home'
  | 'services'
  | 'service-detail'
  | 'appointment-scheduling'
  | 'resources'
  | 'community'
  | 'notifications'
  | 'emergency'
  | 'donations'
  | 'profile'
  | 'feedback';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [previousScreen, setPreviousScreen] = useState<Screen>('splash');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName] = useState('Michael');
  const [userEmail] = useState('michael.anderson@email.com');
  const [userRole] = useState('Veteran');
  
  // Show splash screen for 3 seconds
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('login');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);
  
  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('login');
  };
  
  const handleNavigate = (screen: string, serviceId?: string) => {
    setPreviousScreen(currentScreen);
    setCurrentScreen(screen as Screen);
  };
  
  const handleBack = () => {
    setCurrentScreen(previousScreen);
  };
  
  const handleBottomNavNavigate = (screen: string) => {
    const screenMap: { [key: string]: Screen } = {
      home: 'home',
      services: 'services',
      community: 'community',
      profile: 'profile'
    };
    setCurrentScreen(screenMap[screen] || 'home');
  };
  
  const showBottomNav = isAuthenticated && !['service-detail', 'appointment-scheduling', 'notifications', 'emergency', 'donations', 'feedback'].includes(currentScreen);
  
  return (
    <div className="h-screen w-screen bg-[#fefefe] overflow-hidden flex items-center justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-[430px] h-full bg-[#fefefe] relative shadow-2xl">
        {/* Screen Content */}
        {currentScreen === 'splash' && <SplashScreen />}
        
        {currentScreen === 'login' && (
          <LoginScreen 
            onLogin={handleLogin}
            onNavigateToSignup={() => setCurrentScreen('signup')}
          />
        )}
        
        {currentScreen === 'signup' && (
          <SignupScreen 
            onSignup={handleLogin}
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        )}
        
        {currentScreen === 'home' && (
          <DashboardScreen 
            userName={userName}
            onNavigate={handleNavigate}
          />
        )}
        
        {currentScreen === 'services' && (
          <ServicesScreen onNavigate={handleNavigate} />
        )}
        
        {currentScreen === 'service-detail' && (
          <ServiceDetailScreen 
            onNavigate={handleNavigate}
            onBack={handleBack}
          />
        )}
        
        {currentScreen === 'appointment-scheduling' && (
          <AppointmentSchedulingScreen 
            onBack={handleBack}
            onConfirm={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'resources' && (
          <ResourceLibraryScreen />
        )}
        
        {currentScreen === 'community' && (
          <CommunityScreen onNavigate={handleNavigate} />
        )}
        
        {currentScreen === 'notifications' && (
          <NotificationsScreen onBack={handleBack} />
        )}
        
        {currentScreen === 'emergency' && (
          <EmergencyScreen onBack={handleBack} />
        )}
        
        {currentScreen === 'donations' && (
          <DonationsScreen onBack={handleBack} />
        )}
        
        {currentScreen === 'profile' && (
          <ProfileScreen 
            userName={userName}
            userEmail={userEmail}
            userRole={userRole}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        )}
        
        {currentScreen === 'feedback' && (
          <FeedbackScreen onBack={handleBack} />
        )}
        
        {/* Bottom Navigation */}
        {showBottomNav && (
          <BottomNav 
            active={currentScreen === 'home' ? 'home' : currentScreen === 'services' ? 'services' : currentScreen === 'community' ? 'community' : 'profile'}
            onNavigate={handleBottomNavNavigate}
          />
        )}
      </div>
    </div>
  );
}
