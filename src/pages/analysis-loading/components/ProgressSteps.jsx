import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressSteps = ({ currentStep = 0, className = '' }) => {
  const steps = [
    {
      id: 1,
      label: 'Accessing Data',
      description: 'Connecting to Spotify',
      icon: 'Database'
    },
    {
      id: 2,
      label: 'Analyzing Patterns',
      description: 'Processing listening habits',
      icon: 'TrendingUp'
    },
    {
      id: 3,
      label: 'Preparing Charges',
      description: 'Compiling evidence',
      icon: 'FileText'
    },
    {
      id: 4,
      label: 'Finalizing Case',
      description: 'Building your case file',
      icon: 'CheckCircle'
    }
  ];

  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
        {steps?.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div
              key={step?.id}
              className={`flex flex-col items-center text-center p-4 md:p-5 lg:p-6 rounded-lg border transition-base ${
                isActive
                  ? 'bg-accent/10 border-accent'
                  : isCompleted
                  ? 'bg-muted border-border' :'bg-card border-border opacity-50'
              }`}
            >
              <div
                className={`flex items-center justify-center w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full mb-3 md:mb-4 transition-base ${
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : isCompleted
                    ? 'bg-success text-success-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                <Icon
                  name={isCompleted ? 'Check' : step?.icon}
                  size={24}
                  color="currentColor"
                />
              </div>
              <h3 className="text-sm md:text-base lg:text-lg font-semibold mb-1 md:mb-2">
                {step?.label}
              </h3>
              <p className="caption text-muted-foreground">{step?.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressSteps;