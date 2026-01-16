import React from 'react';
import Icon from '../../../components/AppIcon';

const ChargeCard = ({ charge, personaStyle }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'text-error';
      case 'major':
        return 'text-warning';
      case 'minor':
        return 'text-accent';
      default:
        return 'text-foreground';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return 'AlertTriangle';
      case 'major':
        return 'AlertCircle';
      case 'minor':
        return 'Info';
      default:
        return 'FileText';
    }
  };

  return (
    <div className="bg-card border border-border rounded-xl p-4 md:p-6 lg:p-8 transition-base hover:shadow-lg">
      <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-6">
        <div className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-lg bg-${charge?.severity === 'critical' ? 'error' : charge?.severity === 'major' ? 'warning' : 'accent'}/10 flex items-center justify-center`}>
          <Icon 
            name={getSeverityIcon(charge?.severity)} 
            size={24} 
            className={getSeverityColor(charge?.severity)}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="caption text-muted-foreground">CHARGE #{charge?.id}</span>
            <span className={`caption font-medium ${getSeverityColor(charge?.severity)}`}>
              {charge?.severity?.toUpperCase()}
            </span>
          </div>
          <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-foreground mb-2">
            {charge?.claim}
          </h3>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Icon name="FileSearch" size={18} className="text-accent" />
            <h4 className="text-sm md:text-base font-semibold text-foreground">Evidence</h4>
          </div>
          <div className="bg-muted rounded-lg p-3 md:p-4">
            <ul className="space-y-2">
              {charge?.evidence?.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-sm md:text-base text-foreground">
                  <Icon name="ChevronRight" size={16} className="text-accent flex-shrink-0 mt-1" />
                  <span className="flex-1">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Icon name="Scale" size={18} className="text-accent" />
            <h4 className="text-sm md:text-base font-semibold text-foreground">Verdict</h4>
          </div>
          <div className="bg-primary/5 border-l-4 border-accent rounded-r-lg p-3 md:p-4">
            <p className="text-sm md:text-base text-foreground leading-relaxed">
              {charge?.verdict}
            </p>
          </div>
        </div>

        {charge?.recommendation && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-3 md:p-4">
            <div className="flex items-start gap-2">
              <Icon name="Lightbulb" size={18} className="text-success flex-shrink-0 mt-1" />
              <div>
                <h5 className="text-sm font-semibold text-success mb-1">Recommendation</h5>
                <p className="text-sm text-foreground">{charge?.recommendation}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChargeCard;