import React from 'react';
import Icon from '../../../components/AppIcon';

const GenreOverlapChart = ({ 
  sharedGenres = [], 
  userOnlyGenres = [], 
  friendOnlyGenres = [],
  userName = "You",
  friendName = "Friend"
}) => {
  const totalGenres = sharedGenres?.length + userOnlyGenres?.length + friendOnlyGenres?.length;
  const overlapPercentage = totalGenres > 0 ? Math.round((sharedGenres?.length / totalGenres) * 100) : 0;

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6">
      <div className="flex items-start gap-3 md:gap-4 mb-6">
        <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-lg flex-shrink-0">
          <Icon name="Music" size={20} color="var(--color-accent)" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">Genre Overlap Analysis</h3>
          <p className="caption text-muted-foreground">Comparative genre distribution between listening profiles</p>
        </div>
      </div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="caption text-muted-foreground">Overall Overlap</span>
          <span className="data-text text-lg font-semibold text-accent">{overlapPercentage}%</span>
        </div>
        <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent transition-base"
            style={{ width: `${overlapPercentage}%` }}
          />
        </div>
      </div>
      <div className="space-y-4">
        {sharedGenres?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Icon name="CheckCircle2" size={16} color="var(--color-success)" />
              <h4 className="text-sm font-medium text-foreground">Shared Genres ({sharedGenres?.length})</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {sharedGenres?.map((genre, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-success/10 text-success text-xs md:text-sm rounded-full border border-success/20"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        )}

        {userOnlyGenres?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Icon name="User" size={16} color="var(--color-accent)" />
              <h4 className="text-sm font-medium text-foreground">{userName} Only ({userOnlyGenres?.length})</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {userOnlyGenres?.map((genre, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-accent/10 text-accent text-xs md:text-sm rounded-full border border-accent/20"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        )}

        {friendOnlyGenres?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Icon name="Users" size={16} color="var(--color-secondary)" />
              <h4 className="text-sm font-medium text-foreground">{friendName} Only ({friendOnlyGenres?.length})</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {friendOnlyGenres?.map((genre, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-secondary/10 text-secondary text-xs md:text-sm rounded-full border border-secondary/20"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GenreOverlapChart;