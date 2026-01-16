import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';


const PrivacyControlPanel = ({ onSettingsChange }) => {
  const [settings, setSettings] = useState({
    allowComparisons: true,
    showTopArtists: true,
    showTopGenres: true,
    showListeningStats: false
  });

  const handleToggle = (key) => {
    const newSettings = {
      ...settings,
      [key]: !settings?.[key]
    };
    setSettings(newSettings);
    if (onSettingsChange) {
      onSettingsChange(newSettings);
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6">
      <div className="flex items-start gap-3 md:gap-4 mb-6">
        <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-lg flex-shrink-0">
          <Icon name="Shield" size={20} color="var(--color-accent)" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">Privacy Controls</h3>
          <p className="caption text-muted-foreground">Manage what data friends can see in comparisons</p>
        </div>
      </div>
      <div className="space-y-4">
        <Checkbox
          label="Allow friends to compare with my data"
          description="Enable or disable all comparison features"
          checked={settings?.allowComparisons}
          onChange={() => handleToggle('allowComparisons')}
        />

        <div className={`space-y-4 pl-4 md:pl-6 border-l-2 border-border ${!settings?.allowComparisons ? 'opacity-50 pointer-events-none' : ''}`}>
          <Checkbox
            label="Show my top artists"
            description="Display artist preferences in comparisons"
            checked={settings?.showTopArtists}
            onChange={() => handleToggle('showTopArtists')}
            disabled={!settings?.allowComparisons}
          />

          <Checkbox
            label="Show my top genres"
            description="Display genre distribution data"
            checked={settings?.showTopGenres}
            onChange={() => handleToggle('showTopGenres')}
            disabled={!settings?.allowComparisons}
          />

          <Checkbox
            label="Show detailed listening statistics"
            description="Include repetition rates and listening patterns"
            checked={settings?.showListeningStats}
            onChange={() => handleToggle('showListeningStats')}
            disabled={!settings?.allowComparisons}
          />
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start gap-3 p-3 md:p-4 bg-muted/50 rounded-lg">
          <Icon name="Info" size={16} color="var(--color-muted-foreground)" className="flex-shrink-0 mt-0.5" />
          <p className="caption text-muted-foreground">
            Your privacy settings are applied immediately. Friends will only see data you've explicitly allowed. You can change these settings at any time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyControlPanel;