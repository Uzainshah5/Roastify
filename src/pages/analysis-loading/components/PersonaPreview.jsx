import React from 'react';
import Icon from '../../../components/AppIcon';

const PersonaPreview = ({ persona = 'therapist', className = '' }) => {
  const personaData = {
    therapist: {
      name: 'The Therapist',
      icon: 'Brain',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/20',
      message: "Let\'s explore what your music choices reveal about your emotional patterns..."
    },
    ex: {
      name: 'The Ex',
      icon: 'HeartCrack',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
      message: "Oh, I see you're still listening to that. How predictable..."
    },
    snob: {
      name: 'The Music Snob',
      icon: 'Glasses',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/20',
      message: "Preparing to dissect your pedestrian music selections with scholarly precision..."
    },
    scientist: {
      name: 'The Data Scientist',
      icon: 'BarChart3',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20',
      message: "Calculating statistical anomalies in your listening behavior. Standard deviation: concerning..."
    },
    friend: {
      name: 'The Best Friend',
      icon: 'Heart',
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/20',
      message: "Okay bestie, let me be real with you about your music taste..."
    }
  };

  const currentPersona = personaData?.[persona] || personaData?.therapist;

  return (
    <div
      className={`w-full p-6 md:p-8 lg:p-10 rounded-xl border ${currentPersona?.bgColor} ${currentPersona?.borderColor} ${className}`}
    >
      <div className="flex flex-col items-center text-center">
        <div
          className={`flex items-center justify-center w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full ${currentPersona?.bgColor} mb-4 md:mb-5 lg:mb-6`}
        >
          <Icon
            name={currentPersona?.icon}
            size={32}
            className={currentPersona?.color}
          />
        </div>
        <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-3 md:mb-4">
          {currentPersona?.name}
        </h3>
        <p className="text-sm md:text-base lg:text-lg text-muted-foreground italic max-w-2xl">
          "{currentPersona?.message}"
        </p>
      </div>
    </div>
  );
};

export default PersonaPreview;