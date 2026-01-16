import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadge = ({ icon, text }) => {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-muted/50 rounded-lg">
      <Icon name={icon} size={16} color="var(--color-muted-foreground)" />
      <span className="caption text-muted-foreground">{text}</span>
    </div>
  );
};

export default SecurityBadge;