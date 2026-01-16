import React from 'react';
import Icon from '../../../components/AppIcon';

const PersonaExplanation = () => {
  return (
    <div className="p-4 md:p-6 lg:p-8 bg-card rounded-xl border border-border mb-6 md:mb-8 lg:mb-10">
      <div className="flex items-start gap-3 md:gap-4">
        <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-lg bg-accent/10 flex items-center justify-center">
          <Icon name="Info" size={20} color="var(--color-accent)" className="md:w-6 md:h-6 lg:w-7 lg:h-7" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground mb-2 md:mb-3">
            How Persona Selection Works
          </h3>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed mb-3 md:mb-4">
            Your Spotify listening data will be analyzed identically regardless of persona choice. However, the way your music taste is interpreted, presented, and roasted will vary dramatically based on the persona you select.
          </p>
          <div className="space-y-2 md:space-y-3">
            <div className="flex items-start gap-2 md:gap-3">
              <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5 md:w-5 md:h-5" />
              <p className="text-sm md:text-base text-foreground">
                Same data, different perspectives and delivery styles
              </p>
            </div>
            <div className="flex items-start gap-2 md:gap-3">
              <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5 md:w-5 md:h-5" />
              <p className="text-sm md:text-base text-foreground">
                Each persona presents charges in their unique voice and format
              </p>
            </div>
            <div className="flex items-start gap-2 md:gap-3">
              <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5 md:w-5 md:h-5" />
              <p className="text-sm md:text-base text-foreground">
                You can change personas later to see different interpretations
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaExplanation;