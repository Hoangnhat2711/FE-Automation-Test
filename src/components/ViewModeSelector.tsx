import React from 'react';

interface ViewModeSelectorProps {
  onViewModeChange: (mode: 'deepstream' | 'rule') => void;
  selectedMode: 'deepstream' | 'rule';
}

const ViewModeSelector: React.FC<ViewModeSelectorProps> = ({ onViewModeChange, selectedMode }) => {
  return (
    <div className="view-mode-selector">
      <h2>Chọn chế độ xem</h2>
      <div className="mode-buttons">
        <button
          className={selectedMode === 'deepstream' ? 'active' : ''}
          onClick={() => onViewModeChange('deepstream')}
        >
          Xem kết quả DeepStream
        </button>
        <button
          className={selectedMode === 'rule' ? 'active' : ''}
          onClick={() => onViewModeChange('rule')}
        >
          Xem kết quả Rule
        </button>
      </div>
    </div>
  );
};

export default ViewModeSelector;
