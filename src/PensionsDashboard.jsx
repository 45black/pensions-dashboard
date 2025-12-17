import React, { useState, useEffect } from 'react';

// 45black Brand Colours - Saville Signature Palette
const COLORS = {
  black: '#000000',
  charcoal: '#1A1A1A',
  cardBg: '#1A1C20',
  mediumGray: '#666666',
  lightGray: '#F5F5F5',
  white: '#FFFFFF',
  savilleGreen: '#4A7C59',
  savilleTeal: '#2E8B8B',
  savilleBlue: '#1565C0',
  savillePurple: '#7B1FA2',
  savilleCoral: '#E65100',
  savilleOrange: '#F57C00',
  savilleYellow: '#FFD54F',
};

// Saville Code Bar Component
const SavilleCodeBar = ({ height = '6px' }) => {
  const colours = [COLORS.savilleGreen, COLORS.savilleTeal, COLORS.savilleBlue, 
                   COLORS.savillePurple, COLORS.savilleCoral, COLORS.savilleOrange];
  return (
    <div style={{ display: 'flex', height, width: '100%' }}>
      {colours.map((c, i) => <div key={i} style={{ flex: 1, background: c }} />)}
    </div>
  );
};

// Priority Badge
const PriorityBadge = ({ priority }) => {
  const colors = {
    Critical: COLORS.savilleCoral,
    High: COLORS.savilleOrange,
    Medium: COLORS.savilleYellow,
    Low: COLORS.mediumGray,
  };
  return (
    <span style={{
      padding: '2px 8px',
      borderRadius: '4px',
      fontSize: '11px',
      fontWeight: '600',
      background: colors[priority] || COLORS.mediumGray,
      color: priority === 'Medium' ? COLORS.black : COLORS.white,
    }}>
      {priority || 'N/A'}
    </span>
  );
};

// Category Chip
const CategoryChip = ({ label, color }) => (
  <span style={{
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '11px',
    background: color || COLORS.savilleBlue,
    color: COLORS.white,
    marginRight: '6px',
  }}>
    {label}
  </span>
);

// Stats Card
const StatsCard = ({ title, value, subtitle, color }) => (
  <div style={{
    background: COLORS.cardBg,
    borderRadius: '8px',
    padding: '20px',
    borderLeft: `4px solid ${color || COLORS.savilleBlue}`,
  }}>
    <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginBottom: '4px' }}>{title}</div>
    <div style={{ fontSize: '28px', fontWeight: '700', color: COLORS.white }}>{value}</div>
    {subtitle && <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginTop: '4px' }}>{subtitle}</div>}
  </div>
);

// Obligation Card
const ObligationCard = ({ obligation, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: COLORS.cardBg,
      borderRadius: '8px',
      padding: '16px',
      cursor: 'pointer',
      borderLeft: `4px solid ${obligation.tpr_priority === 'Critical' ? COLORS.savilleCoral : 
                              obligation.tpr_priority === 'High' ? COLORS.savilleOrange : COLORS.savilleBlue}`,
      transition: 'transform 0.15s ease',
    }}
    onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
    onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
      <code style={{ fontSize: '12px', color: COLORS.savilleTeal, fontFamily: 'IBM Plex Mono, monospace' }}>
        {obligation.obligation_id}
      </code>
      <PriorityBadge priority={obligation.tpr_priority} />
    </div>
    <div style={{ fontSize: '14px', fontWeight: '600', color: COLORS.white, marginBottom: '8px', lineHeight: '1.4' }}>
      {obligation.title}
    </div>
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
      {obligation.type_category && (
        <CategoryChip label={obligation.type_category} color={COLORS.savillePurple} />
      )}
      {obligation.source_category && (
        <CategoryChip 
          label={obligation.source_category.replace(' Legislation', '')} 
          color={obligation.source_category.includes('Primary') ? COLORS.savilleGreen : 
                 obligation.source_category.includes('Secondary') ? COLORS.savilleTeal : COLORS.mediumGray} 
        />
      )}
    </div>
    {obligation.similarity_percent && (
      <div style={{ marginTop: '8px', fontSize: '11px', color: COLORS.savilleGreen }}>
        {obligation.similarity_percent.toFixed(1)}% match
      </div>
    )}
  </div>
);


// Obligation Detail Modal
const ObligationDetail = ({ obligation, onClose }) => {
  if (!obligation) return null;
  
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 1000, padding: '20px',
    }} onClick={onClose}>
      <div style={{
        background: COLORS.charcoal, borderRadius: '8px',
        maxWidth: '700px', width: '100%', maxHeight: '90vh',
        overflow: 'auto', border: `1px solid ${COLORS.mediumGray}`,
      }} onClick={e => e.stopPropagation()}>
        <SavilleCodeBar height="4px" />
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
            <code style={{ fontSize: '14px', color: COLORS.savilleTeal, fontFamily: 'IBM Plex Mono, monospace' }}>
              {obligation.obligation_id}
            </code>
            <button onClick={onClose} style={{
              background: 'none', border: 'none', color: COLORS.mediumGray,
              fontSize: '24px', cursor: 'pointer', padding: '0', lineHeight: '1',
            }}>×</button>
          </div>
          
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: COLORS.white, marginBottom: '16px', lineHeight: '1.3' }}>
            {obligation.title}
          </h2>
          
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <PriorityBadge priority={obligation.tpr_priority} />
            {obligation.type_category && <CategoryChip label={obligation.type_category} color={COLORS.savillePurple} />}
            {obligation.source_category && <CategoryChip label={obligation.source_category} color={COLORS.savilleTeal} />}
          </div>
          
          {obligation.description && (
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginBottom: '4px' }}>DESCRIPTION</div>
              <div style={{ fontSize: '14px', color: COLORS.lightGray, lineHeight: '1.6' }}>{obligation.description}</div>
            </div>
          )}
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {obligation.reference && (
              <div>
                <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginBottom: '4px' }}>REFERENCE</div>
                <div style={{ fontSize: '13px', color: COLORS.white }}>{obligation.reference}</div>
              </div>
            )}
            {obligation.frequency && (
              <div>
                <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginBottom: '4px' }}>FREQUENCY</div>
                <div style={{ fontSize: '13px', color: COLORS.white }}>{obligation.frequency}</div>
              </div>
            )}
            {obligation.responsible_party && (
              <div>
                <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginBottom: '4px' }}>RESPONSIBLE</div>
                <div style={{ fontSize: '13px', color: COLORS.white }}>{obligation.responsible_party}</div>
              </div>
            )}
            {obligation.penalty_amount && (
              <div>
                <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginBottom: '4px' }}>PENALTY</div>
                <div style={{ fontSize: '13px', color: COLORS.savilleCoral }}>{obligation.penalty_amount}</div>
              </div>
            )}
          </div>
          
          <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
            {obligation.db_applicable && <span style={{ padding: '4px 8px', background: COLORS.savilleGreen, borderRadius: '4px', fontSize: '11px', color: COLORS.white }}>DB</span>}
            {obligation.dc_applicable && <span style={{ padding: '4px 8px', background: COLORS.savilleBlue, borderRadius: '4px', fontSize: '11px', color: COLORS.white }}>DC</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

// Gap Analysis Result
const GapItem = ({ gap }) => (
  <div style={{
    background: COLORS.cardBg, borderRadius: '8px', padding: '12px 16px',
    borderLeft: `4px solid ${gap.gap_score > 80 ? COLORS.savilleCoral : gap.gap_score > 60 ? COLORS.savilleOrange : COLORS.savilleYellow}`,
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  }}>
    <div>
      <div style={{ fontSize: '13px', fontWeight: '600', color: COLORS.white }}>{gap.title}</div>
      <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginTop: '4px' }}>{gap.obligation_id} • {gap.type_category}</div>
    </div>
    <div style={{ textAlign: 'right' }}>
      <div style={{ fontSize: '18px', fontWeight: '700', color: gap.gap_score > 80 ? COLORS.savilleCoral : COLORS.savilleOrange }}>
        {gap.gap_score.toFixed(0)}%
      </div>
      <div style={{ fontSize: '10px', color: COLORS.mediumGray }}>gap score</div>
    </div>
  </div>
);


// Main Dashboard Component
export default function PensionsDashboard() {
  const [view, setView] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedObligation, setSelectedObligation] = useState(null);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({ type_category: '', source_category: '', tpr_priority: '' });
  const [gapResults, setGapResults] = useState(null);
  const [knownObligations, setKnownObligations] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const API_BASE = 'https://pensions-obligations-api.onrender.com';
  const API_KEY = 'dev_45black_2024';
  
  useEffect(() => {
    fetch(`${API_BASE}/api/v1/stats`)
      .then(r => r.json())
      .then(setStats)
      .catch(e => console.error('Stats error:', e));
  }, []);
  
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/api/v1/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-API-Key': API_KEY },
        body: JSON.stringify({
          query: searchQuery, limit: 20,
          filters: Object.fromEntries(Object.entries(filters).filter(([_, v]) => v)),
        }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setSearchResults(data.results || []);
    } catch (e) { setError(e.message); }
    setLoading(false);
  };
  
  const handleGapAnalysis = async () => {
    setLoading(true);
    setError(null);
    const known = knownObligations.split(/[,\n]/).map(s => s.trim()).filter(Boolean);
    try {
      const response = await fetch(`${API_BASE}/api/v1/gap-analysis`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-API-Key': API_KEY },
        body: JSON.stringify({ known_obligations: known, threshold: 50 }),
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setGapResults(data);
    } catch (e) { setError(e.message); }
    setLoading(false);
  };
  
  const fetchObligationDetail = async (id) => {
    try {
      const response = await fetch(`${API_BASE}/api/v1/obligation/${id}`, { headers: { 'X-API-Key': API_KEY } });
      const data = await response.json();
      setSelectedObligation(data);
    } catch (e) { console.error('Detail error:', e); }
  };

  
  return (
    <div style={{ minHeight: '100vh', background: COLORS.black, color: COLORS.white, fontFamily: '"IBM Plex Sans", Arial, sans-serif' }}>
      <SavilleCodeBar />
      
      {/* Header */}
      <header style={{ padding: '20px 32px', borderBottom: `1px solid ${COLORS.charcoal}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '700', margin: 0 }}>UK Pensions Obligations</h1>
            <div style={{ fontSize: '11px', color: COLORS.mediumGray, marginTop: '4px' }}>
              Powered by 45black • {stats?.total_obligations?.toLocaleString() || '...'} obligations indexed
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['search', 'browse', 'gaps'].map(v => (
              <button key={v} onClick={() => setView(v)} style={{
                padding: '8px 16px', borderRadius: '4px', border: 'none',
                background: view === v ? COLORS.savilleBlue : COLORS.charcoal,
                color: COLORS.white, fontSize: '12px', fontWeight: '600', cursor: 'pointer',
              }}>{v === 'gaps' ? 'Gap Analysis' : v.charAt(0).toUpperCase() + v.slice(1)}</button>
            ))}
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main style={{ padding: '24px 32px', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Stats Row */}
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
            <StatsCard title="Total Obligations" value={stats.total_obligations?.toLocaleString()} subtitle="UK pensions law" color={COLORS.savilleBlue} />
            <StatsCard title="Governance" value={stats.by_type_category?.find(t => t.category === 'Governance')?.count?.toLocaleString()} subtitle="obligations" color={COLORS.savillePurple} />
            <StatsCard title="High Priority" value={((stats.by_priority?.find(p => p.priority === 'High')?.count || 0) + (stats.by_priority?.find(p => p.priority === 'Critical')?.count || 0)).toLocaleString()} subtitle="critical + high" color={COLORS.savilleCoral} />
            <StatsCard title="Coverage" value="99.5%" subtitle="of UK pensions law" color={COLORS.savilleGreen} />
          </div>
        )}

        {/* Search View */}
        {view === 'search' && (
          <div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <input type="text" placeholder="Search obligations... (e.g., 'trustee knowledge requirements')"
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                style={{ flex: 1, padding: '12px 16px', borderRadius: '4px', border: `1px solid ${COLORS.mediumGray}`,
                  background: COLORS.charcoal, color: COLORS.white, fontSize: '14px', outline: 'none' }} />
              <button onClick={handleSearch} disabled={loading} style={{
                padding: '12px 24px', borderRadius: '4px', border: 'none', background: COLORS.savilleBlue,
                color: COLORS.white, fontSize: '14px', fontWeight: '600', cursor: loading ? 'wait' : 'pointer',
              }}>{loading ? 'Searching...' : 'Search'}</button>
            </div>
            
            {/* Filters */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <select value={filters.type_category} onChange={(e) => setFilters({ ...filters, type_category: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '4px', border: `1px solid ${COLORS.mediumGray}`,
                  background: COLORS.charcoal, color: COLORS.white, fontSize: '12px' }}>
                <option value="">All Types</option>
                <option value="Governance">Governance</option>
                <option value="Reporting">Reporting</option>
                <option value="Funding">Funding</option>
                <option value="Compliance">Compliance</option>
                <option value="Investment">Investment</option>
              </select>
              <select value={filters.source_category} onChange={(e) => setFilters({ ...filters, source_category: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '4px', border: `1px solid ${COLORS.mediumGray}`,
                  background: COLORS.charcoal, color: COLORS.white, fontSize: '12px' }}>
                <option value="">All Sources</option>
                <option value="Primary Legislation">Primary Legislation</option>
                <option value="Secondary Legislation">Secondary Legislation</option>
                <option value="Regulatory Guidance">Regulatory Guidance</option>
              </select>
              <select value={filters.tpr_priority} onChange={(e) => setFilters({ ...filters, tpr_priority: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '4px', border: `1px solid ${COLORS.mediumGray}`,
                  background: COLORS.charcoal, color: COLORS.white, fontSize: '12px' }}>
                <option value="">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            
            {error && <div style={{ padding: '12px 16px', background: COLORS.savilleCoral, borderRadius: '4px', marginBottom: '16px' }}>{error}</div>}
            
            {/* Results */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {searchResults.map((obl, i) => (
                <ObligationCard key={obl.obligation_id || i} obligation={obl} onClick={() => fetchObligationDetail(obl.obligation_id)} />
              ))}
            </div>
            
            {searchResults.length === 0 && searchQuery && !loading && (
              <div style={{ textAlign: 'center', padding: '48px', color: COLORS.mediumGray }}>
                No results found. Try different search terms or adjust filters.
              </div>
            )}
          </div>
        )}

        {/* Browse View */}
        {view === 'browse' && stats && (
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Browse by Category</h2>
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '13px', color: COLORS.mediumGray, marginBottom: '12px' }}>BY TYPE</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                {stats.by_type_category?.map((cat, i) => (
                  <div key={cat.category} style={{ background: COLORS.cardBg, borderRadius: '8px', padding: '16px', cursor: 'pointer',
                    borderLeft: `4px solid ${[COLORS.savillePurple, COLORS.savilleBlue, COLORS.savilleTeal, COLORS.savilleGreen, COLORS.savilleOrange, COLORS.savilleCoral][i % 6]}`,
                  }} onClick={() => { setFilters({ ...filters, type_category: cat.category }); setSearchQuery(cat.category.toLowerCase() + ' obligations'); setView('search'); }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: COLORS.white }}>{cat.category}</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: COLORS.savilleBlue, marginTop: '8px' }}>{cat.count.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: '13px', color: COLORS.mediumGray, marginBottom: '12px' }}>BY SOURCE</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                {stats.by_source_category?.map((cat, i) => (
                  <div key={cat.category} style={{ background: COLORS.cardBg, borderRadius: '8px', padding: '16px', cursor: 'pointer',
                    borderLeft: `4px solid ${[COLORS.savilleGreen, COLORS.savilleTeal, COLORS.savillePurple][i % 3]}`,
                  }} onClick={() => { setFilters({ ...filters, source_category: cat.category }); setSearchQuery(cat.category.toLowerCase()); setView('search'); }}>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: COLORS.white }}>{cat.category}</div>
                    <div style={{ fontSize: '24px', fontWeight: '700', color: COLORS.savilleTeal, marginTop: '8px' }}>{cat.count.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Gap Analysis View */}
        {view === 'gaps' && (
          <div>
            <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>Compliance Gap Analysis</h2>
            <p style={{ fontSize: '13px', color: COLORS.mediumGray, marginBottom: '20px' }}>
              Enter the obligation IDs your scheme already complies with, and we'll identify potential gaps.
            </p>
            
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <textarea placeholder="Enter known obligation IDs (one per line or comma-separated)&#10;e.g., PA04-s247-001, TPR-GC-001"
                value={knownObligations} onChange={(e) => setKnownObligations(e.target.value)}
                style={{ flex: 1, padding: '12px 16px', borderRadius: '4px', border: `1px solid ${COLORS.mediumGray}`,
                  background: COLORS.charcoal, color: COLORS.white, fontSize: '13px', minHeight: '100px',
                  resize: 'vertical', fontFamily: 'IBM Plex Mono, monospace' }} />
            </div>
            
            <button onClick={handleGapAnalysis} disabled={loading} style={{
              padding: '12px 24px', borderRadius: '4px', border: 'none', background: COLORS.savilleCoral,
              color: COLORS.white, fontSize: '14px', fontWeight: '600', cursor: loading ? 'wait' : 'pointer', marginBottom: '24px',
            }}>{loading ? 'Analyzing...' : 'Run Gap Analysis'}</button>
            
            {error && <div style={{ padding: '12px 16px', background: COLORS.savilleCoral, borderRadius: '4px', marginBottom: '16px' }}>{error}</div>}
            
            {gapResults && (
              <div>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
                  <StatsCard title="Known Obligations" value={gapResults.known_obligations_count} color={COLORS.savilleGreen} />
                  <StatsCard title="Gaps Found" value={gapResults.gaps_found} color={COLORS.savilleCoral} />
                  <StatsCard title="Threshold" value={`${gapResults.threshold}%`} color={COLORS.savilleBlue} />
                </div>
                <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>Top Compliance Gaps</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {gapResults.gaps?.slice(0, 20).map((gap, i) => <GapItem key={gap.obligation_id || i} gap={gap} />)}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      
      {/* Footer */}
      <footer style={{ padding: '16px 32px', borderTop: `1px solid ${COLORS.charcoal}`, textAlign: 'center', fontSize: '11px', color: COLORS.mediumGray }}>
        45black Limited • UK Pensions Obligations Graph Database • {new Date().getFullYear()}
      </footer>
      
      {/* Detail Modal */}
      {selectedObligation && <ObligationDetail obligation={selectedObligation} onClose={() => setSelectedObligation(null)} />}
    </div>
  );
}
