import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../../components/ui/AppHeader';
import Button from '../../components/ui/Button';
import PersonaCard from './components/PersonaCard';
import PersonaExplanation from './components/PersonaExplanation';
import Icon from '../../components/AppIcon';


const PersonaSelection = () => {
  const navigate = useNavigate();
  const [selectedPersona, setSelectedPersona] = useState(null);

  const personas = [
    {
      id: 'therapist',
      name: 'The Therapist',
      tagline: 'Let\'s unpack this together',
      icon: 'Couch',
      description: 'Passive-aggressive psychoanalysis of your music choices, revealing deep-seated issues through your playlist patterns. Every song is a cry for help.',
      intensity: 3,
      approach: 'Analytical',
      sampleRoast: 'Interesting how you listen to breakup songs at 2 AM. We should explore why you\'re emotionally unavailable to upbeat music.'
    },
    {
      id: 'ex',
      name: 'The Ex',
      tagline: 'I know what you did',
      icon: 'HeartCrack',
      description: 'Bitter, personal attacks on your music taste with intimate knowledge of your listening habits. Takes everything personally and makes it about them.',
      intensity: 5,
      approach: 'Emotional',
      sampleRoast: 'You\'re still listening to OUR song? Pathetic. At least I moved on to better music. Unlike you, clearly.'
    },
    {
      id: 'snob',
      name: 'The Music Snob',
      tagline: 'You wouldn\'t understand',
      icon: 'Glasses',
      description: 'Elitist, gatekeeping commentary on your mainstream choices. Judges you for not knowing obscure B-sides and questions your cultural sophistication.',
      intensity: 4,
      approach: 'Critical',
      sampleRoast: 'Top 40 hits? How pedestrian. I was listening to their unreleased demos before they sold out. You wouldn\'t get it.'
    },
    {
      id: 'scientist',
      name: 'The Data Scientist',
      tagline: 'The numbers don\'t lie',
      icon: 'Calculator',
      description: 'Dry, statistical analysis delivered with clinical precision. Reduces your music taste to percentages, correlations, and disappointing metrics.',
      intensity: 2,
      approach: 'Statistical',
      sampleRoast: 'Your genre diversity index is 2.3 standard deviations below average. 87% repetition rate indicates limited exploratory behavior.'
    },
    {
      id: 'bestfriend',
      name: 'The Best Friend',
      tagline: 'I love you, but...',
      icon: 'Heart',
      description: 'Honest, affectionate roasting from someone who knows you too well. Calls out your questionable choices while still supporting your journey.',
      intensity: 3,
      approach: 'Supportive',
      sampleRoast: 'Bestie, we need to talk about your 3 AM sad girl playlist. I love you, but this is concerning. Let\'s get you some serotonin.'
    }
  ];

  const handlePersonaSelect = (personaId) => {
    setSelectedPersona(personaId);
  };

  const handleContinue = () => {
    if (selectedPersona) {
      navigate('/analysis-loading', { state: { persona: selectedPersona } });
    }
  };

  const selectedPersonaData = personas?.find(p => p?.id === selectedPersona);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader isAuthenticated={true} userProgression={0} />
      <main className="pt-[60px] md:pt-[60px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
          <div className="mb-6 md:mb-8 lg:mb-10">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2 md:mb-3">
              Select Your Roast Persona
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground">
              Choose how you want your music taste to be analyzed and roasted. Each persona will examine the same data but deliver their verdict in a unique style.
            </p>
          </div>

          <PersonaExplanation />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-6 md:mb-8 lg:mb-10">
            {personas?.map((persona) => (
              <PersonaCard
                key={persona?.id}
                persona={persona}
                isSelected={selectedPersona === persona?.id}
                onSelect={handlePersonaSelect}
              />
            ))}
          </div>

          {selectedPersona && (
            <div className="sticky bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-border p-4 md:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Icon name={selectedPersonaData?.icon} size={20} color="var(--color-accent)" className="md:w-6 md:h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="caption text-muted-foreground">Selected Persona</p>
                    <p className="text-base md:text-lg font-semibold text-foreground">
                      {selectedPersonaData?.name}
                    </p>
                  </div>
                </div>
                <Button
                  variant="default"
                  size="lg"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={handleContinue}
                  className="w-full md:w-auto"
                >
                  Continue with {selectedPersonaData?.name}
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PersonaSelection;