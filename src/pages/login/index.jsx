import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../../components/ui/AppHeader';
import AppDescription from './components/AppDescription';
import LoginButton from './components/LoginButton';
import TrustSignals from './components/TrustSignals';
import LegalNotice from './components/LegalNotice';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSpotifyLogin = async () => {
    setLoading(true);
    
    try {
      // Simulate API call to /auth/login endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful authentication
      // In production, this would redirect to Spotify OAuth
      // and return here with auth tokens
      
      // Navigate to persona selection after successful login
      navigate('/persona-selection');
    } catch (error) {
      console.error('Login failed:', error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader isAuthenticated={false} />
      
      <main className="pt-[60px] md:pt-[60px] min-h-screen flex items-center justify-center px-4 md:px-6 lg:px-8">
        <div className="w-full max-w-md mx-auto">
          <div className="bg-card rounded-2xl shadow-lg border border-border p-6 md:p-8 lg:p-10">
            <AppDescription />
            
            <div className="space-y-4 md:space-y-5">
              <LoginButton onClick={handleSpotifyLogin} loading={loading} />
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground caption">
                    Secure Authentication
                  </span>
                </div>
              </div>
              
              <TrustSignals />
            </div>
            
            <LegalNotice />
          </div>
          
          <div className="mt-6 md:mt-8 text-center">
            <p className="caption text-muted-foreground">
              Don't have a Spotify account?{' '}
              <a 
                href="https://www.spotify.com/signup" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Sign up here
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;