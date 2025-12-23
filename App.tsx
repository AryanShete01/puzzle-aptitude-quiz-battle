
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomePage from './components/pages/HomePage';
import LoginPage from './components/pages/LoginPage';
import SignupPage from './components/pages/SignupPage';
import DashboardPage from './components/pages/DashboardPage';
import CreateBattlePage from './components/pages/CreateBattlePage';
import JoinBattlePage from './components/pages/JoinBattlePage';
import LobbyPage from './components/pages/LobbyPage';
import QuizBattlePage from './components/pages/QuizBattlePage';
import PracticePage from './components/pages/PracticePage';
import PracticeQuizPage from './components/pages/PracticeQuizPage';
import { useAuth } from './context/AuthContext';

const App = () => {
  const [route, setRoute] = useState(window.location.hash || '#home');
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#home');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!loading) {
      const isAuthPage = route === '#login' || route === '#signup';
      const protectedPages = ['#dashboard', '#create-battle', '#join-battle', '#practice'];
      const isProtectedPage = protectedPages.includes(route) || route.startsWith('#lobby/') || route.startsWith('#battle/') || route.startsWith('#practice-quiz/');
      
      if (user && isAuthPage) {
        window.location.hash = '#dashboard';
      }
      if (!user && isProtectedPage) {
        window.location.hash = '#login';
      }
    }
  }, [route, user, loading]);

  const renderPage = () => {
    if (loading) {
      return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    const [page, param] = route.split('/');
    
    if (!user && (page.startsWith('#dashboard') || page.startsWith('#create-battle') || page.startsWith('#join-battle') || page.startsWith('#lobby') || page.startsWith('#battle') || page.startsWith('#practice'))) {
      return <LoginPage />;
    }

    switch (page) {
      case '#login':
        return <LoginPage />;
      case '#signup':
        return <SignupPage />;
      case '#dashboard':
        return <DashboardPage />;
      case '#create-battle':
        return <CreateBattlePage />;
      case '#join-battle':
        return <JoinBattlePage />;
      case '#practice':
        return <PracticePage />;
      case '#practice-quiz':
        return param ? <PracticeQuizPage sessionId={param} /> : <PracticePage />;
      case '#lobby':
        return param ? <LobbyPage roomId={param} /> : <DashboardPage />;
      case '#battle':
        return param ? <QuizBattlePage roomId={param} /> : <DashboardPage />;
      case '#home':
      default:
        return <HomePage />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
};

export default App;
