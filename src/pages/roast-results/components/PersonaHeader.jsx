import React from 'react';
import Icon from '../../../components/AppIcon';

const PersonaHeader = ({ persona }) => {
  const getPersonaIcon = (personaType) => {
    switch (personaType) {
      case 'therapist':
        return 'Brain';
      case 'ex':
        return 'HeartCrack';
      case 'snob':
        return 'GraduationCap';
      case 'scientist':
        return 'FlaskConical';
      case 'friend':
        return 'Heart';
      default:
        return 'User';
    }
  };

  const getPersonaColor = (personaType) => {
    switch (personaType) {
      case 'therapist':
        return 'text-purple-500';
      case 'ex':
        return 'text-red-500';
      case 'snob':
        return 'text-amber-500';
      case 'scientist':
        return 'text-blue-500';
      case 'friend':
        return 'text-green-500';
      default:
        return 'text-accent';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6 lg:p-8 mb-6 md:mb-8">
      <div className="flex items-center gap-3 md:gap-4 mb-4">
        <div className={`w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full bg-${persona?.type === 'therapist' ? 'purple' : persona?.type === 'ex' ? 'red' : persona?.type === 'snob' ? 'amber' : persona?.type === 'scientist' ? 'blue' : 'green'}-500/10 flex items-center justify-center`}>
          <Icon 
            name={getPersonaIcon(persona?.type)} 
            size={32} 
            className={getPersonaColor(persona?.type)}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground mb-1">
            {persona?.name}
          </h2>
          <p className="caption text-muted-foreground">{persona?.subtitle}</p>
        </div>
      </div>
      <div className="bg-muted rounded-lg p-3 md:p-4">
        <p className="text-sm md:text-base text-foreground italic">
          "{persona?.openingStatement}"
        </p>
      </div>
    </div>
  );
};

export default PersonaHeader;