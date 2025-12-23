import React, { useState } from 'react';
import './App.css';
import DirectorySelector from './components/DirectorySelector';
import ViewModeSelector from './components/ViewModeSelector';
import DeepStreamViewer from './components/DeepStreamViewer';
import RuleViewer from './components/RuleViewer';

function App() {
  const [experimentsPath, setExperimentsPath] = useState<string>('');
  const [viewMode, setViewMode] = useState<'deepstream' | 'rule'>('deepstream');

  return (
    <div className="App">
      <header className="header">
        <h1>Experiments Viewer</h1>
      </header>
      
      <DirectorySelector 
        onDirectorySelect={setExperimentsPath}
        selectedDirectory={experimentsPath}
      />
      
      {experimentsPath && (
        <ViewModeSelector 
          onViewModeChange={setViewMode}
          selectedMode={viewMode}
        />
      )}
      
      {experimentsPath && viewMode === 'deepstream' && (
        <DeepStreamViewer experimentsPath={experimentsPath} />
      )}
      
      {experimentsPath && viewMode === 'rule' && (
        <RuleViewer experimentsPath={experimentsPath} />
      )}
    </div>
  );
}

export default App;