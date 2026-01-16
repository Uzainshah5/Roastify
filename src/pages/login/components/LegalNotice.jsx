import React from 'react';

const LegalNotice = () => {
  return (
    <div className="mt-8 md:mt-10 lg:mt-12 px-4">
      <p className="caption text-muted-foreground text-center max-w-lg mx-auto">
        By logging in, you agree to grant MusicTasteRoast access to your Spotify listening data for analysis purposes. Your data is processed securely and never shared with third parties.
      </p>
    </div>
  );
};

export default LegalNotice;