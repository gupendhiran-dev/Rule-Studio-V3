import { useState } from 'react';
import { Plus, Download, Search, MoreVertical, ChevronDown, FlaskConical, RefreshCw } from 'lucide-react';
import { RULES, type Rule } from '../lib/data';

type Props = {
  onEdit: (rule: Rule) => void;
  onNew: () => void;
  onTest: () => void;
};

const LABEL_STYLES: Record<string, string> = {
  EXPIRED: 'bg-orange-100 text-orange-700',
  USABILITY: 'bg-purple-100 text-purple-700',
  underAge: 'bg-yellow-100 text-yellow-800',
};

function Score({ v }: { v: number }) {
  const cls = v >= 100 ? 'text-red-600' : v >= 80 ? 'text-orange-500' : 'text-yellow-600';
  return <span className={`font-semibold text-sm ${cls}`}>{v}</span>;
}

export default function RuleList({ onEdit, onNew, onTest }: Props) {
  const [search, setSearch] = useState('');
  const filtered = RULES.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex flex-col h-full bg-jumio-bg">
      {/* Top header */}
      <div className="h-12 bg-white border-b border-jumio-border flex items-center justify-between px-6 flex-shrink-0">
        <div className="flex items-center gap-2 text-sm text-jumio-muted">
          <span>Rulesets</span>
          <span className="text-gray-300">/</span>
          <span className="text-jumio-text font-medium">Jumio Default Ruleset</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-jumio-muted">Merchant: <strong className="text-jumio-text">Vialto UAT</strong></span>
          <button onClick={onTest} className="btn-outline text-xs py-1.5 px-3">
            <FlaskConical size={13} /> Rules Testing
          </button>
          <button onClick={onNew} className="btn-primary text-xs py-1.5 px-3">
            <Plus size={13} /> Create Rule
          </button>
        </div>
      </div>

      {/* Sub-header */}
      <div className="h-10 bg-white border-b border-jumio-border flex items-center justify-between px-6 flex-shrink-0">
        <span className="version-pill">
          <RefreshCw size={10} /> VERSION 16
        </span>
        <div className="flex items-center gap-2">
          <button className="btn-ghost text-xs py-1 px-2">
            <Download size={11} /> Download All
          </button>
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              className="input-field pl-8 py-1.5 text-xs w-52"
              placeholder="Search rules..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto bg-white">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-jumio-border">
              {['Row ID', 'Name', 'Version', 'Expression', 'Category', 'Labels', 'Score', 'Modified', ''].map((h, i) => (
                <th key={i} className="px-4 py-3 text-left text-xs font-semibold text-jumio-muted uppercase tracking-wider whitespace-nowrap">
                  {h} {['Name','Score','Modified'].includes(h) && <ChevronDown size={9} className="inline" />}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((rule, idx) => (
              <tr
                key={rule.id}
                onClick={() => onEdit(rule)}
                className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3 text-xs text-gray-400">{idx + 1}</td>
                <td className="px-4 py-3">
                  <span className="text-jumio-blue font-medium text-sm hover:underline">{rule.name}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="version-pill"><RefreshCw size={9} /> VERSION {rule.ver}</span>
                </td>
                <td className="px-4 py-3 max-w-[280px]">
                  <span className="font-mono text-xs text-gray-500 truncate block">{rule.expr.slice(0, 65)}…</span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{rule.cat}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 flex-wrap">
                    {rule.labels.map(l => (
                      <span key={l} className={`tag ${LABEL_STYLES[l] || 'bg-gray-100 text-gray-600'}`}>{l}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3"><Score v={rule.score} /></td>
                <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{rule.mod}</td>
                <td className="px-4 py-3">
                  <button className="p-1 rounded hover:bg-gray-100 text-gray-400" onClick={e => e.stopPropagation()}>
                    <MoreVertical size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
