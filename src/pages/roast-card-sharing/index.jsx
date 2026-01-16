import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../../components/ui/AppHeader';
import ProgressIndicator from '../../components/ui/ProgressIndicator';
import ContextualActionBar from '../../components/ui/ContextualActionBar';
import CardPreview from './components/CardPreview';
import CustomizationPanel from './components/CustomizationPanel';
import ShareButtons from './components/ShareButtons';
import Icon from '../../components/AppIcon';


const RoastCardSharing = () => {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  const mockCharges = [
    {
      id: 1,
      claim: "Excessive Nostalgia Dependency",
      evidence: "87% of your top tracks are from 2010-2015. You're basically running a personal time machine disguised as a Spotify account.",
      verdict: "Guilty of living in the past"
    },
    {
      id: 2,
      claim: "Genre Identity Crisis",
      evidence: "Your playlist jumps from death metal to Taylor Swift to lo-fi hip hop within 3 songs. Pick a lane, or at least use turn signals.",
      verdict: "Guilty of musical whiplash"
    },
    {
      id: 3,
      claim: "Repetition Addiction",
      evidence: "You\'ve played \'Mr. Brightside\' 247 times this year. The Killers called—they want their royalty check.",
      verdict: "Guilty of obsessive behavior"
    },
    {
      id: 4,
      claim: "Mainstream Denial Syndrome",
      evidence: "Claims to have 'eclectic taste' but 90% of your artists are in Spotify's Top 100. You're not unique, you're just basic with extra steps.",
      verdict: "Guilty of false advertising"
    },
    {
      id: 5,
      claim: "Emotional Manipulation Through Music",
      evidence: "Your 'Sad Boi Hours' playlist has 847 songs and gets played at 2 AM every night. Therapy exists, you know.",
      verdict: "Guilty of weaponized melancholy"
    }
  ];

  const [selectedCharges, setSelectedCharges] = useState([mockCharges?.[0], mockCharges?.[1], mockCharges?.[2]]);
  const [theme, setTheme] = useState('dark');
  const [layout, setLayout] = useState('square');
  const [persona] = useState('The Music Snob');
  const [userLevel] = useState(3);

  const handleChargeToggle = (charge) => {
    setSelectedCharges(prev => {
      const exists = prev?.some(c => c?.id === charge?.id);
      if (exists) {
        return prev?.filter(c => c?.id !== charge?.id);
      } else {
        if (prev?.length >= 3) {
          return [...prev?.slice(1), charge];
        }
        return [...prev, charge];
      }
    });
  };

  const handleDownload = () => {
    alert('Card download functionality would capture the card preview as an image file. In production, this would use html2canvas or similar library.');
  };

  const handleGenerateVariation = () => {
    const availableCharges = mockCharges?.filter(c => !selectedCharges?.some(sc => sc?.id === c?.id));
    if (availableCharges?.length > 0) {
      const randomCharge = availableCharges?.[Math.floor(Math.random() * availableCharges?.length)];
      setSelectedCharges(prev => [...prev?.slice(1), randomCharge]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader isAuthenticated={true} userProgression={userLevel} />
      
      <main className="pt-[60px] md:pt-[60px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
          {/* Page Header */}
          <div className="mb-6 md:mb-8 lg:mb-10">
            <button
              onClick={() => navigate('/roast-results')}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-base mb-4 md:mb-6"
            >
              <Icon name="ArrowLeft" size={20} />
              <span className="text-sm md:text-base">Back to Results</span>
            </button>
            
            <div className="space-y-2 md:space-y-3">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground" style={{ fontFamily: 'Crimson Text, serif' }}>
                Share Your Roast
              </h1>
              <p className="text-sm md:text-base lg:text-lg text-muted-foreground">
                Create a shareable card featuring your music taste roast. Customize the design and share it across social media platforms.
              </p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="mb-6 md:mb-8">
            <ProgressIndicator currentLevel={userLevel} maxLevel={4} />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-10 mb-6 md:mb-8 lg:mb-10">
            {/* Card Preview */}
            <div className="space-y-4 md:space-y-6">
              <div className="bg-card border border-border rounded-xl p-4 md:p-6 lg:p-8">
                <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Crimson Text, serif' }}>
                  Card Preview
                </h2>
                <div ref={cardRef}>
                  <CardPreview
                    selectedCharges={selectedCharges}
                    theme={theme}
                    layout={layout}
                    persona={persona}
                  />
                </div>
              </div>

              {/* Share Buttons - Mobile */}
              <div className="lg:hidden bg-card border border-border rounded-xl p-4 md:p-6">
                <ShareButtons
                  onDownload={handleDownload}
                  onGenerateVariation={handleGenerateVariation}
                />
              </div>
            </div>

            {/* Customization Panel */}
            <div className="space-y-4 md:space-y-6">
              <div className="bg-card border border-border rounded-xl p-4 md:p-6 lg:p-8">
                <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground mb-4 md:mb-6" style={{ fontFamily: 'Crimson Text, serif' }}>
                  Customize Your Card
                </h2>
                <CustomizationPanel
                  charges={mockCharges}
                  selectedCharges={selectedCharges}
                  onChargeToggle={handleChargeToggle}
                  theme={theme}
                  onThemeChange={setTheme}
                  layout={layout}
                  onLayoutChange={setLayout}
                />
              </div>

              {/* Share Buttons - Desktop */}
              <div className="hidden lg:block bg-card border border-border rounded-xl p-4 md:p-6 lg:p-8">
                <ShareButtons
                  onDownload={handleDownload}
                  onGenerateVariation={handleGenerateVariation}
                />
              </div>
            </div>
          </div>

          {/* Contextual Action Bar */}
          <ContextualActionBar
            currentLevel={userLevel}
            maxLevel={4}
            onShare={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            onCompare={() => navigate('/friends-comparison')}
          />

          {/* Tips Section */}
          <div className="mt-6 md:mt-8 lg:mt-10 bg-muted rounded-xl p-4 md:p-6 lg:p-8">
            <div className="flex items-start gap-3 md:gap-4">
              <Icon name="Lightbulb" size={24} className="text-accent flex-shrink-0 mt-1" />
              <div className="space-y-2 md:space-y-3">
                <h3 className="text-base md:text-lg lg:text-xl font-semibold text-foreground" style={{ fontFamily: 'Crimson Text, serif' }}>
                  Sharing Tips
                </h3>
                <ul className="space-y-1 md:space-y-2 text-sm md:text-base text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={16} className="text-accent flex-shrink-0 mt-1" />
                    <span>Square format works best for Instagram posts and Twitter</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={16} className="text-accent flex-shrink-0 mt-1" />
                    <span>Story format is optimized for Instagram and Facebook Stories</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={16} className="text-accent flex-shrink-0 mt-1" />
                    <span>Select your most entertaining charges for maximum engagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon name="Check" size={16} className="text-accent flex-shrink-0 mt-1" />
                    <span>Generate multiple variations to share different aspects of your roast</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RoastCardSharing;