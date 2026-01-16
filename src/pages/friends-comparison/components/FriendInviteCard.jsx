import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FriendInviteCard = () => {
  const [inviteLink, setInviteLink] = useState('https://musictasteroast.app/invite/abc123xyz');
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareViaEmail = () => {
    const subject = encodeURIComponent('Compare Your Music Taste with Me!');
    const body = encodeURIComponent(`I've been analyzing my music taste on MusicTasteRoast and I'd love to see how ours compare!\n\nJoin here: ${inviteLink}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6">
      <div className="flex items-start gap-3 md:gap-4 mb-6">
        <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-lg flex-shrink-0">
          <Icon name="UserPlus" size={20} color="var(--color-accent)" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">Invite Friends</h3>
          <p className="caption text-muted-foreground">Share your unique invite link to enable comparisons</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="caption text-muted-foreground mb-2 block">Your Invite Link</label>
          <div className="flex gap-2">
            <Input
              type="text"
              value={inviteLink}
              readOnly
              className="flex-1"
            />
            <Button
              variant={copied ? "success" : "outline"}
              iconName={copied ? "Check" : "Copy"}
              onClick={handleCopyLink}
              className="flex-shrink-0"
            >
              {copied ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Button
            variant="outline"
            iconName="Mail"
            iconPosition="left"
            onClick={handleShareViaEmail}
            fullWidth
          >
            Share via Email
          </Button>
          <Button
            variant="outline"
            iconName="Share2"
            iconPosition="left"
            fullWidth
          >
            Share Link
          </Button>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-start gap-3 p-3 md:p-4 bg-accent/5 rounded-lg border border-accent/20">
            <Icon name="Lightbulb" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="caption text-foreground font-medium mb-1">How It Works</p>
              <p className="caption text-muted-foreground">
                Friends who join using your link will automatically appear in your comparison list. They'll need to complete their own music taste analysis first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FriendInviteCard;