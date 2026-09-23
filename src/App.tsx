import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopNav } from './components/TopNav';
import { BottomNav } from './components/BottomNav';
import { ReviewModal } from './components/ReviewModal';
import { LandingPage } from './pages/LandingPage';
import { MatchesPage } from './pages/MatchesPage';
import { ChatPage } from './pages/ChatPage';
import { AddToyModal } from './pages/AddToyModal';
import { WishlistPage } from './pages/WishlistPage';
import { ProfilePage } from './pages/ProfilePage';
import { Sparkles } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeScreen, toastMessage } = useApp();

  const renderScreen = () => {
    switch (activeScreen) {
      case 'landing':
        return <LandingPage />;
      case 'matches':
        return <MatchesPage />;
      case 'chat':
        return <ChatPage />;
      case 'add_toy':
        return <AddToyModal />;
      case 'wishlist':
        return <WishlistPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] flex flex-col font-sans text-black selection:bg-[#FEE2EE] selection:text-black">
      {/* 1. Header (Matching Figma Top Navigation) */}
      <TopNav />

      {/* 2. Main Page Viewport Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6">
        {renderScreen()}
      </main>

      {/* 3. Mobile Bottom Navigation */}
      <BottomNav />

      {/* 4. Toast Notifications */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-black text-white text-xs font-bold px-4 py-3 rounded-2xl border-2 border-black shadow-[4px_4px_0px_#DE3178] flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-200 max-w-sm w-full mx-4">
          <Sparkles className="w-4 h-4 text-[#F6C12C] shrink-0" />
          <span className="flex-1">{toastMessage}</span>
        </div>
      )}

      {/* 5. Review & Rating Modal */}
      <ReviewModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
