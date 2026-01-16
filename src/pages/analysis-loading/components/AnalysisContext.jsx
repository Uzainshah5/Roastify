import React from 'react';
import Icon from '../../../components/AppIcon';

const AnalysisContext = ({ className = '' }) => {
  const dataPoints = [
    {
      id: 1,
      icon: 'Music',
      label: 'Top Artists',
      description: 'Your most played artists'
    },
    {
      id: 2,
      icon: 'Disc',
      label: 'Top Tracks',
      description: 'Your favorite songs'
    },
    {
      id: 3,
      icon: 'Radio',
      label: 'Genre Distribution',
      description: 'Your musical preferences'
    },
    {
      id: 4,
      icon: 'Activity',
      label: 'Listening Patterns',
      description: 'Your behavior analysis'
    }
  ];

  return (
    <div className={`w-full ${className}`}>
      <div className="bg-card border border-border rounded-xl p-6 md:p-8 lg:p-10">
        <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-4 md:mb-5 lg:mb-6 text-center">
          Building Your Case File
        </h3>
        <p className="text-sm md:text-base text-muted-foreground text-center mb-6 md:mb-8 lg:mb-10">
          We're analyzing your Spotify data to compile evidence for your music taste charges
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 lg:gap-6">
          {dataPoints?.map((point) => (
            <div
              key={point?.id}
              className="flex items-start gap-3 md:gap-4 p-4 md:p-5 rounded-lg bg-muted/50"
            >
              <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-lg bg-accent/10 flex-shrink-0">
                <Icon
                  name={point?.icon}
                  size={20}
                  className="text-accent"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm md:text-base font-semibold mb-1">
                  {point?.label}
                </h4>
                <p className="caption text-muted-foreground">
                  {point?.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalysisContext;