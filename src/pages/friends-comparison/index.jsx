import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppHeader from '../../components/ui/AppHeader';
import ProgressIndicator from '../../components/ui/ProgressIndicator';
import ContextualActionBar from '../../components/ui/ContextualActionBar';
import ComparativeAnalysisHeader from './components/ComparativeAnalysisHeader';
import ComparisonMetricCard from './components/ComparisonMetricCard';
import GenreOverlapChart from './components/GenreOverlapChart';
import PrivacyControlPanel from './components/PrivacyControlPanel';
import FriendInviteCard from './components/FriendInviteCard';
import MetricExplanationCard from './components/MetricExplanationCard';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const FriendsComparison = () => {
  const navigate = useNavigate();
  const [currentLevel] = useState(2);
  const [showExplanations, setShowExplanations] = useState(false);

  const comparisonData = {
    userName: "Alex",
    friendName: "Jordan",
    comparisonDate: new Date(2026, 0, 15),
    metrics: {
      totalCharges: {
        user: 12,
        friend: 15
      },
      genreOverlap: {
        user: 68,
        friend: 68
      },
      repetitionRate: {
        user: 42,
        friend: 31
      },
      artistDiversity: {
        user: 156,
        friend: 203
      }
    },
    genres: {
      shared: ["Indie Rock", "Alternative", "Electronic", "Pop", "Hip Hop"],
      userOnly: ["Jazz", "Classical", "Folk"],
      friendOnly: ["Metal", "R&B", "Country", "Blues"]
    }
  };

  const handlePrivacyChange = (settings) => {
    console.log('Privacy settings updated:', settings);
  };

  const handleBackToResults = () => {
    navigate('/roast-results');
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader isAuthenticated={true} userProgression={currentLevel} />
      <main className="pt-[60px] md:pt-[60px]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
          <div className="mb-6 md:mb-8">
            <Button
              variant="ghost"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={handleBackToResults}
            >
              Back to My Results
            </Button>
          </div>

          <div className="space-y-6 md:space-y-8">
            <ComparativeAnalysisHeader
              userName={comparisonData?.userName}
              friendName={comparisonData?.friendName}
              comparisonDate={comparisonData?.comparisonDate}
            />

            <div className="flex flex-col lg:flex-row items-start gap-4 md:gap-6">
              <div className="w-full lg:w-auto">
                <ProgressIndicator currentLevel={currentLevel} maxLevel={4} />
              </div>
              <div className="w-full lg:flex-1">
                <ContextualActionBar
                  currentLevel={currentLevel}
                  maxLevel={4}
                  onShare={() => navigate('/roast-card-sharing')}
                  onCompare={() => {}}
                  onDeeperAnalysis={() => navigate('/roast-results')}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 p-4 md:p-6 bg-card border border-border rounded-xl">
              <div className="flex items-center gap-3">
                <Icon name="BarChart3" size={24} color="var(--color-accent)" />
                <h2 className="text-lg md:text-xl font-semibold text-foreground">Comparison Metrics</h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                iconName={showExplanations ? "ChevronUp" : "ChevronDown"}
                iconPosition="right"
                onClick={() => setShowExplanations(!showExplanations)}
              >
                {showExplanations ? "Hide" : "Show"} Explanations
              </Button>
            </div>

            {showExplanations && (
              <MetricExplanationCard />
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              <ComparisonMetricCard
                title="Total Charges Filed"
                description="Cumulative formal charges against each music taste profile"
                userValue={comparisonData?.metrics?.totalCharges?.user}
                friendValue={comparisonData?.metrics?.totalCharges?.friend}
                userName={comparisonData?.userName}
                friendName={comparisonData?.friendName}
                metricType="number"
                icon="FileText"
              />

              <ComparisonMetricCard
                title="Genre Overlap"
                description="Percentage of shared musical genre preferences"
                userValue={comparisonData?.metrics?.genreOverlap?.user}
                friendValue={comparisonData?.metrics?.genreOverlap?.friend}
                userName={comparisonData?.userName}
                friendName={comparisonData?.friendName}
                metricType="percentage"
                icon="Music"
              />

              <ComparisonMetricCard
                title="Repetition Tendency"
                description="Frequency of replaying same tracks and artists"
                userValue={comparisonData?.metrics?.repetitionRate?.user}
                friendValue={comparisonData?.metrics?.repetitionRate?.friend}
                userName={comparisonData?.userName}
                friendName={comparisonData?.friendName}
                metricType="percentage"
                icon="Repeat"
              />

              <ComparisonMetricCard
                title="Artist Diversity Score"
                description="Number of unique artists in listening history"
                userValue={comparisonData?.metrics?.artistDiversity?.user}
                friendValue={comparisonData?.metrics?.artistDiversity?.friend}
                userName={comparisonData?.userName}
                friendName={comparisonData?.friendName}
                metricType="number"
                icon="Users"
              />
            </div>

            <GenreOverlapChart
              sharedGenres={comparisonData?.genres?.shared}
              userOnlyGenres={comparisonData?.genres?.userOnly}
              friendOnlyGenres={comparisonData?.genres?.friendOnly}
              userName={comparisonData?.userName}
              friendName={comparisonData?.friendName}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              <PrivacyControlPanel onSettingsChange={handlePrivacyChange} />
              <FriendInviteCard />
            </div>

            <div className="bg-card border border-border rounded-xl p-6 md:p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg flex-shrink-0">
                  <Icon name="Scale" size={24} color="var(--color-accent)" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground mb-2">Comparative Analysis Summary</h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    This formal comparison reveals notable similarities and divergences in listening patterns between the two profiles under examination.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg border border-border">
                  <h4 className="text-sm font-medium text-foreground mb-2">Key Findings:</h4>
                  <ul className="space-y-2 caption text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Icon name="CheckCircle2" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                      <span>Genre overlap of {comparisonData?.metrics?.genreOverlap?.user}% indicates strong taste alignment in categorical preferences</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="AlertCircle" size={16} color="var(--color-warning)" className="flex-shrink-0 mt-0.5" />
                      <span>Repetition tendency variance suggests different approaches to music discovery and consumption</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Icon name="TrendingUp" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                      <span>Artist diversity differential of {Math.abs(comparisonData?.metrics?.artistDiversity?.user - comparisonData?.metrics?.artistDiversity?.friend)} artists indicates varying exploration patterns</span>
                    </li>
                  </ul>
                </div>

                <div className="flex items-start gap-3 p-4 bg-accent/5 rounded-lg border border-accent/20">
                  <Icon name="Info" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                  <p className="caption text-muted-foreground">
                    This comparative analysis is read-only and based on current Spotify listening data. Metrics may change as listening patterns evolve over time. All comparisons are presented for entertainment purposes only.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FriendsComparison;