import React from 'react';
import Icon from '../../../components/AppIcon';

const ComparisonMetricCard = ({ 
  title, 
  description, 
  userValue, 
  friendValue, 
  userName = "You", 
  friendName = "Friend",
  metricType = "number",
  icon = "BarChart3"
}) => {
  const calculateDifference = () => {
    if (metricType === "percentage") {
      return Math.abs(userValue - friendValue);
    }
    return Math.abs(userValue - friendValue);
  };

  const getComparisonText = () => {
    const diff = calculateDifference();
    if (metricType === "percentage") {
      if (diff < 10) return "Very Similar";
      if (diff < 25) return "Somewhat Similar";
      if (diff < 50) return "Moderately Different";
      return "Very Different";
    }
    if (diff === 0) return "Identical";
    if (diff <= 2) return "Very Close";
    if (diff <= 5) return "Similar";
    return "Different";
  };

  const formatValue = (value) => {
    if (metricType === "percentage") return `${value}%`;
    return value;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6 transition-base hover:shadow-lg">
      <div className="flex items-start gap-3 md:gap-4 mb-4">
        <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-lg flex-shrink-0">
          <Icon name={icon} size={20} color="var(--color-accent)" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">{title}</h3>
          <p className="caption text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="space-y-3 md:space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="caption text-muted-foreground mb-1">{userName}</p>
            <p className="data-text text-xl md:text-2xl font-semibold text-foreground">
              {formatValue(userValue)}
            </p>
          </div>
          <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-muted rounded-full flex-shrink-0">
            <Icon name="ArrowLeftRight" size={16} color="var(--color-muted-foreground)" />
          </div>
          <div className="flex-1 min-w-0 text-right">
            <p className="caption text-muted-foreground mb-1">{friendName}</p>
            <p className="data-text text-xl md:text-2xl font-semibold text-foreground">
              {formatValue(friendValue)}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-center gap-2">
            <span className="caption text-muted-foreground">Similarity:</span>
            <span className="caption font-medium text-accent">{getComparisonText()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonMetricCard;