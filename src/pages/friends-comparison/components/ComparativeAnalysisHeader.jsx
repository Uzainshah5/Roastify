import React from 'react';
import Icon from '../../../components/AppIcon';

const ComparativeAnalysisHeader = ({ userName = "You", friendName = "Friend", comparisonDate }) => {
  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 md:p-8">
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-accent/10 rounded-full flex items-center justify-center mb-2">
              <Icon name="User" size={24} color="var(--color-accent)" />
            </div>
            <span className="text-sm md:text-base font-medium text-foreground">{userName}</span>
          </div>
          
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-muted rounded-full">
            <Icon name="Scale" size={20} color="var(--color-muted-foreground)" />
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-2">
              <Icon name="Users" size={24} color="var(--color-secondary)" />
            </div>
            <span className="text-sm md:text-base font-medium text-foreground">{friendName}</span>
          </div>
        </div>
      </div>

      <div className="text-center">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground mb-2">
          Comparative Music Taste Analysis
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mb-4">
          A formal examination of listening pattern similarities and divergences
        </p>
        {comparisonDate && (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
            <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
            <span className="caption text-muted-foreground">
              Analysis Date: {formatDate(comparisonDate)}
            </span>
          </div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
          <Icon name="FileText" size={16} color="var(--color-muted-foreground)" className="flex-shrink-0 mt-0.5" />
          <p className="caption text-muted-foreground">
            This comparative analysis presents a read-only examination of music listening patterns between two profiles. All metrics are calculated based on Spotify listening data and presented for entertainment purposes only.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComparativeAnalysisHeader;