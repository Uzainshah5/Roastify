import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UnlockPrompt = ({ currentLevel, nextLevel, onUnlock }) => {
  if (currentLevel >= 4) return null;

  return (
    <div className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-xl p-4 md:p-6 lg:p-8 mb-6 md:mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
        <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent/20 flex items-center justify-center">
          <Icon name="Lock" size={32} className="text-accent" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">
            Unlock Level {nextLevel?.level} Analysis
          </h3>
          <p className="text-sm md:text-base text-foreground mb-3">
            {nextLevel?.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <div className="flex items-center gap-2 bg-card rounded-lg px-3 py-1.5">
              <Icon name="Plus" size={16} className="text-accent" />
              <span className="caption text-foreground">{nextLevel?.additionalCharges} more charges</span>
            </div>
            <div className="flex items-center gap-2 bg-card rounded-lg px-3 py-1.5">
              <Icon name="Eye" size={16} className="text-accent" />
              <span className="caption text-foreground">{nextLevel?.insights} deeper insights</span>
            </div>
          </div>
        </div>

        <Button
          variant="default"
          iconName="Unlock"
          iconPosition="left"
          onClick={onUnlock}
          className="w-full md:w-auto"
        >
          Share to Unlock
        </Button>
      </div>
    </div>
  );
};

export default UnlockPrompt;