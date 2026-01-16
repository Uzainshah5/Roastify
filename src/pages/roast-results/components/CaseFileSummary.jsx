import React from 'react';
import Icon from '../../../components/AppIcon';

const CaseFileSummary = ({ summary }) => {
  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6 lg:p-8 mb-6 md:mb-8">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <Icon name="FolderOpen" size={24} className="text-accent" />
        <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground">
          Case File Summary
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-muted rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="FileText" size={18} className="text-accent" />
            <span className="caption text-muted-foreground">Total Charges</span>
          </div>
          <p className="data-text text-2xl md:text-3xl font-semibold text-foreground">
            {summary?.totalCharges}
          </p>
        </div>

        <div className="bg-muted rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="AlertTriangle" size={18} className="text-error" />
            <span className="caption text-muted-foreground">Critical</span>
          </div>
          <p className="data-text text-2xl md:text-3xl font-semibold text-error">
            {summary?.criticalCount}
          </p>
        </div>

        <div className="bg-muted rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Music" size={18} className="text-accent" />
            <span className="caption text-muted-foreground">Top Genre</span>
          </div>
          <p className="text-base md:text-lg font-semibold text-foreground truncate">
            {summary?.topGenre}
          </p>
        </div>

        <div className="bg-muted rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Repeat" size={18} className="text-accent" />
            <span className="caption text-muted-foreground">Repetition Rate</span>
          </div>
          <p className="data-text text-2xl md:text-3xl font-semibold text-foreground">
            {summary?.repetitionRate}%
          </p>
        </div>
      </div>
      <div className="mt-4 md:mt-6 bg-primary/5 border-l-4 border-primary rounded-r-lg p-3 md:p-4">
        <div className="flex items-start gap-2">
          <Icon name="Info" size={18} className="text-primary flex-shrink-0 mt-1" />
          <p className="text-sm md:text-base text-foreground">
            <strong>Case Status:</strong> {summary?.caseStatus}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CaseFileSummary;