import React from 'react';
import Icon from '../../../components/AppIcon';

import { Checkbox } from '../../../components/ui/Checkbox';

const CustomizationPanel = ({ 
  charges, 
  selectedCharges, 
  onChargeToggle, 
  theme, 
  onThemeChange, 
  layout, 
  onLayoutChange 
}) => {
  const themes = [
    { id: 'dark', name: 'Dark Mode', icon: 'Moon' },
    { id: 'light', name: 'Light Mode', icon: 'Sun' },
    { id: 'gradient', name: 'Gradient', icon: 'Palette' }
  ];

  const layouts = [
    { id: 'square', name: 'Square', ratio: '1:1', icon: 'Square' },
    { id: 'landscape', name: 'Landscape', ratio: '16:9', icon: 'RectangleHorizontal' },
    { id: 'story', name: 'Story', ratio: '9:16', icon: 'Smartphone' }
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Select Charges */}
      <div className="space-y-3 md:space-y-4">
        <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground" style={{ fontFamily: 'Crimson Text, serif' }}>
          Select Charges to Feature
        </h3>
        <div className="space-y-2 md:space-y-3">
          {charges?.map((charge) => (
            <div key={charge?.id} className="bg-card border border-border rounded-lg p-3 md:p-4 transition-base hover:border-accent">
              <Checkbox
                checked={selectedCharges?.some(c => c?.id === charge?.id)}
                onChange={() => onChargeToggle(charge)}
                label={charge?.claim}
                description={charge?.evidence?.substring(0, 80) + '...'}
              />
            </div>
          ))}
        </div>
      </div>
      {/* Theme Selection */}
      <div className="space-y-3 md:space-y-4">
        <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground" style={{ fontFamily: 'Crimson Text, serif' }}>
          Card Theme
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {themes?.map((t) => (
            <button
              key={t?.id}
              onClick={() => onThemeChange(t?.id)}
              className={`p-4 md:p-5 rounded-lg border-2 transition-base flex flex-col items-center gap-2 md:gap-3 ${
                theme === t?.id 
                  ? 'border-accent bg-accent/10' :'border-border bg-card hover:border-accent/50'
              }`}
            >
              <Icon name={t?.icon} size={24} className={theme === t?.id ? 'text-accent' : 'text-foreground'} />
              <span className="text-sm md:text-base font-medium text-foreground">{t?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Layout Selection */}
      <div className="space-y-3 md:space-y-4">
        <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground" style={{ fontFamily: 'Crimson Text, serif' }}>
          Card Layout
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
          {layouts?.map((l) => (
            <button
              key={l?.id}
              onClick={() => onLayoutChange(l?.id)}
              className={`p-4 md:p-5 rounded-lg border-2 transition-base flex flex-col items-center gap-2 md:gap-3 ${
                layout === l?.id 
                  ? 'border-accent bg-accent/10' :'border-border bg-card hover:border-accent/50'
              }`}
            >
              <Icon name={l?.icon} size={24} className={layout === l?.id ? 'text-accent' : 'text-foreground'} />
              <div className="text-center">
                <div className="text-sm md:text-base font-medium text-foreground">{l?.name}</div>
                <div className="text-xs text-muted-foreground">{l?.ratio}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomizationPanel;