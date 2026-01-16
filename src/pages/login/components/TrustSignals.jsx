import React from 'react';
import SecurityBadge from './SecurityBadge';

const TrustSignals = () => {
  const badges = [
    { icon: 'Shield', text: 'SSL Secured' },
    { icon: 'Lock', text: 'Data Encrypted' },
    { icon: 'CheckCircle', text: 'OAuth 2.0' }
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mt-6 md:mt-8">
      {badges?.map((badge, index) => (
        <SecurityBadge key={index} icon={badge?.icon} text={badge?.text} />
      ))}
    </div>
  );
};

export default TrustSignals;