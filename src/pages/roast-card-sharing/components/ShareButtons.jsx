import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ShareButtons = ({ onDownload, onGenerateVariation }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    const shareUrl = `${window.location?.origin}/roast-card-sharing`;
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { 
      id: 'twitter', 
      name: 'Twitter', 
      icon: 'Twitter', 
      color: 'bg-[#1DA1F2]',
      action: () => window.open(`https://twitter.com/intent/tweet?text=Check out my music taste roast!&url=${window.location?.origin}`, '_blank')
    },
    { 
      id: 'facebook', 
      name: 'Facebook', 
      icon: 'Facebook', 
      color: 'bg-[#1877F2]',
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location?.origin}`, '_blank')
    },
    { 
      id: 'instagram', 
      name: 'Instagram', 
      icon: 'Instagram', 
      color: 'bg-gradient-to-br from-purple-600 to-pink-500',
      action: () => alert('Download the card and share it to your Instagram Story!')
    },
    { 
      id: 'link', 
      name: copied ? 'Copied!' : 'Copy Link', 
      icon: copied ? 'Check' : 'Link', 
      color: 'bg-secondary',
      action: handleCopyLink
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Social Share Buttons */}
      <div className="space-y-3 md:space-y-4">
        <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground" style={{ fontFamily: 'Crimson Text, serif' }}>
          Share Your Roast
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {shareOptions?.map((option) => (
            <button
              key={option?.id}
              onClick={option?.action}
              className={`${option?.color} text-white p-4 md:p-5 rounded-lg transition-base hover:opacity-90 active:scale-95 flex flex-col items-center gap-2 md:gap-3`}
            >
              <Icon name={option?.icon} size={24} color="white" />
              <span className="text-xs md:text-sm font-medium">{option?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-3 md:gap-4">
        <Button
          variant="default"
          iconName="Download"
          iconPosition="left"
          onClick={onDownload}
          className="flex-1"
        >
          Download Card
        </Button>
        <Button
          variant="outline"
          iconName="RefreshCw"
          iconPosition="left"
          onClick={onGenerateVariation}
          className="flex-1"
        >
          Generate Variation
        </Button>
      </div>
      {/* Platform Preview Info */}
      <div className="bg-muted rounded-lg p-4 md:p-5 space-y-2">
        <div className="flex items-start gap-3">
          <Icon name="Info" size={20} className="text-accent flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-sm md:text-base text-foreground font-medium">
              Sharing Preview
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              Your roast card will appear with the MusicTasteRoast branding and selected charges. The card is optimized for social media visibility and engagement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareButtons;