import React from 'react';
import Icon from '../../../components/AppIcon';

const PersonaCard = ({ persona, isSelected, onSelect }) => {
  const getIntensityColor = (level) => {
    const colors = {
      1: 'bg-green-500',
      2: 'bg-yellow-500',
      3: 'bg-orange-500',
      4: 'bg-red-500',
      5: 'bg-red-700'
    };
    return colors?.[level] || 'bg-gray-500';
  };

  const getApproachIcon = (approach) => {
    const icons = {
      'Analytical': 'Brain',
      'Emotional': 'Heart',
      'Critical': 'AlertTriangle',
      'Statistical': 'BarChart3',
      'Supportive': 'Users'
    };
    return icons?.[approach] || 'MessageCircle';
  };

  return (
    <div
      onClick={() => onSelect(persona?.id)}
      className={`
        relative p-4 md:p-6 lg:p-8 rounded-xl border-2 transition-base cursor-pointer
        ${isSelected 
          ? 'border-accent bg-accent/5' :'border-border bg-card hover:border-accent/50 hover:bg-accent/5'
        }
      `}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e?.key === 'Enter' || e?.key === ' ') {
          e?.preventDefault();
          onSelect(persona?.id);
        }
      }}
    >
      {isSelected && (
        <div className="absolute top-3 right-3 md:top-4 md:right-4 lg:top-6 lg:right-6">
          <div className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 rounded-full bg-accent flex items-center justify-center">
            <Icon name="Check" size={16} color="white" />
          </div>
        </div>
      )}
      <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
        <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon name={persona?.icon} size={24} color="var(--color-primary)" className="md:w-7 md:h-7 lg:w-8 lg:h-8" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground mb-1 md:mb-2">
            {persona?.name}
          </h3>
          <p className="text-xs md:text-sm lg:text-base text-muted-foreground">
            {persona?.tagline}
          </p>
        </div>
      </div>
      <p className="text-sm md:text-base lg:text-lg text-foreground mb-4 md:mb-5 lg:mb-6 leading-relaxed">
        {persona?.description}
      </p>
      <div className="space-y-3 md:space-y-4 mb-4 md:mb-5 lg:mb-6">
        <div className="flex items-center justify-between">
          <span className="caption text-muted-foreground">Roast Intensity</span>
          <div className="flex items-center gap-1 md:gap-1.5">
            {[1, 2, 3, 4, 5]?.map((level) => (
              <div
                key={level}
                className={`
                  w-2 h-6 md:w-2.5 md:h-7 lg:w-3 lg:h-8 rounded-sm
                  ${level <= persona?.intensity ? getIntensityColor(level) : 'bg-muted'}
                `}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="caption text-muted-foreground">Approach Style</span>
          <div className="flex items-center gap-2">
            <Icon name={getApproachIcon(persona?.approach)} size={16} color="var(--color-muted-foreground)" />
            <span className="caption text-foreground">{persona?.approach}</span>
          </div>
        </div>
      </div>
      <div className="p-3 md:p-4 lg:p-5 bg-muted/50 rounded-lg border border-border">
        <p className="caption text-muted-foreground mb-2">Sample Roast:</p>
        <p className="text-sm md:text-base lg:text-lg text-foreground italic leading-relaxed">
          "{persona?.sampleRoast}"
        </p>
      </div>
    </div>
  );
};

export default PersonaCard;