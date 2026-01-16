import React from 'react';
import { useNavigate } from 'react-router-dom';

import Button from './Button';

const ContextualActionBar = ({ 
  currentLevel = 1, 
  maxLevel = 4,
  onShare,
  onCompare,
  onDeeperAnalysis,
  className = '' 
}) => {
  const navigate = useNavigate();

  const handleShare = () => {
    if (onShare) {
      onShare();
    } else {
      navigate('/roast-card-sharing');
    }
  };

  const handleCompare = () => {
    if (onCompare) {
      onCompare();
    } else {
      navigate('/friends-comparison');
    }
  };

  const handleDeeperAnalysis = () => {
    if (onDeeperAnalysis) {
      onDeeperAnalysis();
    }
  };

  const canUnlockNextLevel = currentLevel < maxLevel;

  return (
    <div className={`contextual-action-bar ${className}`}>
      <Button
        variant="default"
        iconName="Share2"
        iconPosition="left"
        onClick={handleShare}
        className="flex-1 md:flex-initial"
      >
        Share Roast
      </Button>

      <Button
        variant="outline"
        iconName="Users"
        iconPosition="left"
        onClick={handleCompare}
        className="flex-1 md:flex-initial"
      >
        Compare with Friends
      </Button>

      {canUnlockNextLevel && (
        <Button
          variant="secondary"
          iconName="Unlock"
          iconPosition="left"
          onClick={handleDeeperAnalysis}
          className="flex-1 md:flex-initial"
        >
          Unlock Deeper Analysis
        </Button>
      )}
    </div>
  );
};

export default ContextualActionBar;