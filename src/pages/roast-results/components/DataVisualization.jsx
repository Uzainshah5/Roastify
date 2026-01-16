import React from 'react';
import Icon from '../../../components/AppIcon';

const DataVisualization = ({ data }) => {
  const maxValue = Math.max(...data?.genreDistribution?.map(g => g?.percentage));

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6 lg:p-8 mb-6 md:mb-8">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <Icon name="BarChart3" size={24} className="text-accent" />
        <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground">
          Genre Distribution Analysis
        </h3>
      </div>
      <div className="space-y-3 md:space-y-4">
        {data?.genreDistribution?.map((genre, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm md:text-base font-medium text-foreground">
                {genre?.name}
              </span>
              <span className="data-text text-sm md:text-base font-semibold text-accent">
                {genre?.percentage}%
              </span>
            </div>
            <div className="w-full h-2 md:h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-base"
                style={{ width: `${(genre?.percentage / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-muted rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-3">
            <Icon name="TrendingUp" size={18} className="text-success" />
            <span className="caption text-muted-foreground">Most Played Artist</span>
          </div>
          <p className="text-base md:text-lg font-semibold text-foreground mb-1">
            {data?.topArtist?.name}
          </p>
          <p className="caption text-muted-foreground">
            {data?.topArtist?.playCount} plays ({data?.topArtist?.percentage}% of total)
          </p>
        </div>

        <div className="bg-muted rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-3">
            <Icon name="Clock" size={18} className="text-warning" />
            <span className="caption text-muted-foreground">Listening Pattern</span>
          </div>
          <p className="text-base md:text-lg font-semibold text-foreground mb-1">
            {data?.listeningPattern?.peakTime}
          </p>
          <p className="caption text-muted-foreground">
            {data?.listeningPattern?.description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataVisualization;