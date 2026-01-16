import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const MetricExplanationCard = () => {
  const [expandedMetric, setExpandedMetric] = useState(null);

  const metrics = [
    {
      id: 'charges',
      title: 'Total Charges',
      icon: 'FileText',
      description: 'The cumulative number of formal charges filed against each music taste profile based on listening patterns, genre choices, and artist preferences.',
      calculation: 'Calculated by analyzing top artists, genre distribution, repetition rates, and listening consistency across multiple data points.'
    },
    {
      id: 'overlap',
      title: 'Genre Overlap',
      icon: 'Music',
      description: 'The percentage of shared musical genres between two listening profiles, indicating taste similarity in categorical preferences.',
      calculation: 'Measured by comparing genre distributions and calculating the intersection percentage of top genres from both profiles.'
    },
    {
      id: 'repetition',
      title: 'Repetition Tendency',
      icon: 'Repeat',
      description: 'A metric indicating how frequently each profile replays the same tracks or artists, revealing listening pattern consistency.',
      calculation: 'Derived from analyzing play count distributions, track replay frequency, and artist dominance in listening history.'
    },
    {
      id: 'diversity',
      title: 'Artist Diversity',
      icon: 'Users',
      description: 'Measures the breadth of artist selection in each profile, indicating exploration versus focused listening habits.',
      calculation: 'Calculated using the number of unique artists, distribution of plays across artists, and concentration metrics.'
    }
  ];

  const toggleMetric = (metricId) => {
    setExpandedMetric(expandedMetric === metricId ? null : metricId);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6">
      <div className="flex items-start gap-3 md:gap-4 mb-6">
        <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-lg flex-shrink-0">
          <Icon name="HelpCircle" size={20} color="var(--color-accent)" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">Understanding Comparison Metrics</h3>
          <p className="caption text-muted-foreground">Detailed explanations of how each metric is calculated and interpreted</p>
        </div>
      </div>
      <div className="space-y-3">
        {metrics?.map((metric) => (
          <div 
            key={metric?.id}
            className="border border-border rounded-lg overflow-hidden transition-base"
          >
            <button
              onClick={() => toggleMetric(metric?.id)}
              className="w-full flex items-center justify-between gap-4 p-4 bg-card hover:bg-muted transition-base text-left"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg flex-shrink-0">
                  <Icon name={metric?.icon} size={16} color="var(--color-accent)" />
                </div>
                <span className="text-sm md:text-base font-medium text-foreground">{metric?.title}</span>
              </div>
              <Icon 
                name={expandedMetric === metric?.id ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                color="var(--color-muted-foreground)"
                className="flex-shrink-0"
              />
            </button>
            
            {expandedMetric === metric?.id && (
              <div className="p-4 bg-muted/50 border-t border-border space-y-3">
                <div>
                  <h4 className="caption font-medium text-foreground mb-1">Description</h4>
                  <p className="caption text-muted-foreground">{metric?.description}</p>
                </div>
                <div>
                  <h4 className="caption font-medium text-foreground mb-1">Calculation Method</h4>
                  <p className="caption text-muted-foreground">{metric?.calculation}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-start gap-3 p-3 md:p-4 bg-accent/5 rounded-lg border border-accent/20">
          <Icon name="Info" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
          <p className="caption text-muted-foreground">
            All metrics are calculated using Spotify API data and are intended for entertainment purposes. Results may vary based on listening history timeframe and data availability.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MetricExplanationCard;