import React from 'react';

import Icon from '../../../components/AppIcon';

const CardPreview = ({ selectedCharges, theme, layout, persona }) => {
  const themeStyles = {
    dark: {
      bg: 'bg-gray-900',
      text: 'text-gray-100',
      accent: 'text-orange-400',
      border: 'border-gray-700'
    },
    light: {
      bg: 'bg-white',
      text: 'text-gray-900',
      accent: 'text-orange-500',
      border: 'border-gray-300'
    },
    gradient: {
      bg: 'bg-gradient-to-br from-orange-500 to-red-600',
      text: 'text-white',
      accent: 'text-yellow-300',
      border: 'border-orange-400'
    }
  };

  const currentTheme = themeStyles?.[theme] || themeStyles?.dark;

  return (
    <div className="w-full">
      <div className={`${layout === 'square' ? 'aspect-square' : layout === 'story' ? 'aspect-[9/16]' : 'aspect-[16/9]'} ${currentTheme?.bg} ${currentTheme?.text} rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col justify-between border-2 ${currentTheme?.border} shadow-2xl overflow-hidden`}>
        {/* Header */}
        <div className="space-y-3 md:space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Icon name="Scale" size={24} className={currentTheme?.accent} />
            </div>
            <div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold" style={{ fontFamily: 'Crimson Text, serif' }}>
                MusicTasteRoast
              </h3>
              <p className="text-xs md:text-sm opacity-80">Case File #{Math.floor(Math.random() * 10000)}</p>
            </div>
          </div>
          
          <div className={`inline-block px-3 py-1 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium ${currentTheme?.accent} bg-orange-500/10`}>
            Roasted by: {persona}
          </div>
        </div>

        {/* Charges */}
        <div className="space-y-3 md:space-y-4 flex-1 py-4 md:py-6">
          {selectedCharges?.slice(0, layout === 'story' ? 2 : 3)?.map((charge, index) => (
            <div key={index} className="space-y-1 md:space-y-2">
              <div className="flex items-start gap-2">
                <Icon name="AlertCircle" size={16} className={currentTheme?.accent} />
                <h4 className="text-sm md:text-base lg:text-lg font-semibold line-clamp-2" style={{ fontFamily: 'Crimson Text, serif' }}>
                  {charge?.claim}
                </h4>
              </div>
              <p className="text-xs md:text-sm opacity-80 line-clamp-2 pl-6">
                {charge?.evidence}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-current/20">
          <div className="text-xs md:text-sm opacity-60">
            {new Date()?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Music" size={16} className={currentTheme?.accent} />
            <span className="text-xs md:text-sm font-medium">Spotify Analysis</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPreview;