import React from 'react';

const ProgressIndicator = ({ currentLevel = 1, maxLevel = 4, className = '' }) => {
  const progressPercentage = (currentLevel / maxLevel) * 100;

  const getLevelLabel = (level) => {
    const labels = {
      1: 'Surface Analysis',
      2: 'Deeper Insights',
      3: 'Critical Review',
      4: 'Complete Verdict'
    };
    return labels?.[level] || 'Unknown';
  };

  const getHintText = () => {
    if (currentLevel < maxLevel) {
      return `Unlock ${getLevelLabel(currentLevel + 1)} by sharing your roast`;
    }
    return 'All levels unlocked';
  };

  return (
    <div className={`progress-indicator ${className}`}>
      <div className="progress-indicator-level">
        Level {currentLevel}/{maxLevel}
      </div>
      <div className="progress-indicator-bar">
        <div
          className="progress-indicator-fill"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <div className="progress-indicator-hint">{getHintText()}</div>
    </div>
  );
};

export default ProgressIndicator;