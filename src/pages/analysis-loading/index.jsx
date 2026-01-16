import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import AppHeader from '../../components/ui/AppHeader';
import LoadingIndicator from './components/LoadingIndicator';
import ProgressSteps from './components/ProgressSteps';
import PersonaPreview from './components/PersonaPreview';
import AnalysisContext from './components/AnalysisContext';

const AnalysisLoading = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [loadingText, setLoadingText] = useState('Accessing your Spotify data');
  
  const selectedPersona = location?.state?.persona || 'therapist';

  const loadingMessages = [
    'Accessing your Spotify data',
    'Analyzing listening patterns',
    'Preparing your charges',
    'Finalizing your case file'
  ];

  useEffect(() => {
    const stepDuration = 7500;
    const totalSteps = 4;

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        const nextStep = prev + 1;
        if (nextStep < totalSteps) {
          setLoadingText(loadingMessages?.[nextStep]);
          return nextStep;
        }
        return prev;
      });
    }, stepDuration);

    const completionTimeout = setTimeout(() => {
      navigate('/roast-results', { 
        state: { 
          persona: selectedPersona,
          analysisComplete: true 
        } 
      });
    }, stepDuration * totalSteps);

    return () => {
      clearInterval(stepInterval);
      clearTimeout(completionTimeout);
    };
  }, [navigate, selectedPersona]);

  return (
    <>
      <Helmet>
        <title>Analyzing Your Music Taste - MusicTasteRoast</title>
        <meta 
          name="description" 
          content="Processing your Spotify data to generate personalized music taste roast" 
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <AppHeader isAuthenticated={true} userProgression={0} />

        <main className="pt-[60px] md:pt-[60px]">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
              <div className="w-full max-w-4xl space-y-8 md:space-y-10 lg:space-y-12">
                <div className="text-center space-y-4 md:space-y-5 lg:space-y-6">
                  <LoadingIndicator />
                  <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
                    {loadingText}
                  </h1>
                  <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
                    Please wait while we compile evidence and prepare your formal charges
                  </p>
                </div>

                <ProgressSteps currentStep={currentStep} />

                <PersonaPreview persona={selectedPersona} />

                <AnalysisContext />

                <div className="bg-muted/50 border border-border rounded-lg p-4 md:p-5 lg:p-6 text-center">
                  <p className="caption text-muted-foreground">
                    This process typically takes 10-30 seconds depending on your listening history
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default AnalysisLoading;