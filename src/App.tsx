import { useState } from 'react';
import Sidebar from './components/Sidebar';
import RuleList from './components/RuleList';
import RuleBuilder from './components/RuleBuilder';
import RuleSimulator from './components/RuleSimulator';
import { type Rule } from './lib/data';

type View = 'list' | 'builder';

export default function App() {
  const [view, setView] = useState<View>('list');
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
  const [showSim, setShowSim] = useState(false);
  const [testRule, setTestRule] = useState<Partial<Rule> | null>(null);

  return (
    <div className="flex h-screen overflow-hidden bg-jumio-bg">
      <Sidebar />
      <main className="ml-[52px] flex-1 flex flex-col overflow-hidden">
        {view === 'list' && (
          <RuleList
            onEdit={rule => { setEditingRule(rule); setView('builder'); }}
            onNew={() => { setEditingRule(null); setView('builder'); }}
            onTest={() => { setTestRule(null); setShowSim(true); }}
          />
        )}
        {view === 'builder' && (
          <RuleBuilder
            rule={editingRule}
            onSave={() => setView('list')}
            onCancel={() => setView('list')}
            onTest={rule => { setTestRule(rule); setShowSim(true); }}
          />
        )}
      </main>

      {showSim && (
        <RuleSimulator
          onClose={() => { setShowSim(false); setTestRule(null); }}
          targetRule={testRule}
        />
      )}
    </div>
  );
}
