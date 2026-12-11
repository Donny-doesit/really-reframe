import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardCheck, ExternalLink, Globe2, LayoutDashboard, Menu, MousePointer2, RotateCcw, Sparkles, WandSparkles } from 'lucide-react';

type Lead = { name: string; website: string; industry: string; objective: string };
const initialLead: Lead = { name: 'Oak & Stone Home Services', website: 'https://example.com', industry: 'Home services', objective: 'Increase quote requests' };
const benefits = [
  { title: 'Visual hierarchy', description: 'Give visitors a clear headline, a compelling reason to trust you, and one next step.' },
  { title: 'Mobile-first layout', description: 'Make the experience readable, easy to tap, and easy to navigate at any screen size.' },
  { title: 'Conversion path', description: 'Reduce friction between landing on the page and contacting your business.' }
];
const exampleAudit = [
  { label: 'Unclear primary action', severity: 'High', detail: 'The original concept has several competing buttons. Choose one primary CTA.' },
  { label: 'Weak service differentiation', severity: 'Medium', detail: 'Make location, specialties, and credibility visible in the first screen.' },
  { label: 'Mobile readability', severity: 'Medium', detail: 'Test headings, tap targets, and navigation on smaller viewports.' }
];
function normalizedUrl(value: string) {
  try { const parsed = new URL(value); return ['https:', 'http:'].includes(parsed.protocol) ? parsed : null; } catch { return null; }
}
function App() {
  const [lead, setLead] = useState<Lead>(initialLead);
  const [activeTab, setActiveTab] = useState<'overview' | 'proposal'>('overview');
  const [view, setView] = useState<'before' | 'after'>('after');
  const [submitted, setSubmitted] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const url = normalizedUrl(lead.website);
  const valid = Boolean(url && url.hostname.includes('.'));
  const setField = (field: keyof Lead, value: string) => { setLead(prev => ({ ...prev, [field]: value })); setSubmitted(false); };
  const proposal = `REALLY REFRAME — WEBSITE MODERNIZATION PROPOSAL\n\nBusiness: ${lead.name || 'Your business'}\nWebsite: ${lead.website}\nIndustry: ${lead.industry}\nPriority: ${lead.objective}\n\nRecommended scope:\n- Clarify the headline, core services and primary call to action.\n- Create a responsive, accessible page layout.\n- Improve trust signals, readability and contact flow.\n- Review the completed prototype before development handoff.\n\nIndicative project starting price: $1,500. Final scope, cost and delivery schedule are subject to review.\n\nNote: This is a planning proposal, not a live site audit or a guaranteed performance improvement.\n`;
  const downloadProposal = () => { const file = new Blob([proposal], { type: 'text/plain;charset=utf-8' }); const href = URL.createObjectURL(file); const a = document.createElement('a'); a.href = href; a.download = 'really-reframe-proposal.txt'; a.click(); URL.revokeObjectURL(href); };
  return <div className="app-shell">
    <aside className={`sidebar ${navOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-icon"><RotateCcw size={21}/></div><div>really<span>reframe</span><small>MODERNIZATION STUDIO</small></div></div>
      <p className="nav-label">WORKSPACE</p>
      <button className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => { setActiveTab('overview'); setNavOpen(false); }}><LayoutDashboard size={18}/> Overview</button>
      <button className={`nav-item ${activeTab === 'proposal' ? 'active' : ''}`} onClick={() => { setActiveTab('proposal'); setNavOpen(false); }}><ClipboardCheck size={18}/> Proposal builder</button>
      <div className="sidebar-bottom"><div className="side-note"><Sparkles size={17}/><strong>Built for better first impressions.</strong><p>Purposeful redesigns, not generic templates.</p></div><a href="https://github.com/Donny-doesit/really-reframe" target="_blank" rel="noreferrer">View on GitHub <ExternalLink size={14}/></a></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-toggle" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle navigation"><Menu size={21}/></button><span className="breadcrumb">Studio <span>/</span> {activeTab === 'overview' ? 'Overview' : 'Proposal builder'}</span><div className="top-right"><span className="status-dot"/> Prototype workspace <span className="avatar">D</span></div></header>
      <div className="content">
        <div className="eyebrow"><span className="pulse"/> THE NEW STANDARD FOR SMALL BUSINESS WEBSITES</div>
        <div className="heading-row"><div><h1>{activeTab === 'overview' ? <>Make the first impression <em>count.</em></> : <>Build a better <em>proposal.</em></>}</h1><p className="intro">Transform a tired digital presence into something clear, confident, and ready for customers.</p></div><div className="version">STUDIO  /  v0.1</div></div>
        <div className="grid-layout">
          <section className="panel intake"><div className="panel-heading"><div><span className="section-kicker">01 / PROJECT INPUT</span><h2>Your next transformation</h2></div><Globe2 size={20}/></div>
            <label htmlFor="company">Business name</label><input id="company" value={lead.name} onChange={e => setField('name',e.target.value)} placeholder="Your business name" maxLength={100}/>
            <label htmlFor="website">Current website</label><div className="url-field"><Globe2 size={16}/><input id="website" value={lead.website} onChange={e => setField('website',e.target.value)} placeholder="https://example.com" aria-invalid={!valid}/></div>
            {!valid && <p className="error">Enter a complete http:// or https:// website URL.</p>}
            <label htmlFor="industry">Business category</label><div className="select-wrap"><select id="industry" value={lead.industry} onChange={e => setField('industry',e.target.value)}><option>Home services</option><option>Professional services</option><option>Restaurant / hospitality</option><option>Retail</option><option>Technology / startup</option><option>Other</option></select><ChevronDown size={16}/></div>
            <label htmlFor="goal">Primary objective</label><div className="select-wrap"><select id="goal" value={lead.objective} onChange={e => setField('objective',e.target.value)}><option>Increase quote requests</option><option>Book more appointments</option><option>Improve credibility</option><option>Increase purchases</option><option>Refresh visual identity</option></select><ChevronDown size={16}/></div>
            <button className="primary-btn" disabled={!valid || !lead.name.trim()} onClick={() => { setSubmitted(true); setActiveTab('proposal'); }}>Create draft proposal <ArrowRight size={17}/></button>
            <p className="privacy">This MVP does not fetch or scan the submitted website. Information stays in your browser session.</p>
          </section>
          <section className="panel showcase"><div className="panel-heading"><div><span className="section-kicker">02 / DESIGN EXPLORATION</span><h2>The difference is in the details.</h2></div><span className="demo-tag">ILLUSTRATIVE DEMO</span></div>
            <div className="preview-switch" role="group" aria-label="Example website view"><button onClick={() => setView('before')} aria-pressed={view==='before'} className={view==='before'?'selected':''}>Before</button><button onClick={() => setView('after')} aria-pressed={view==='after'} className={view==='after'?'selected':''}>After <Sparkles size={13}/></button></div>
            <div className="browser-preview"><div className="browser-top"><div className="browser-dots"><i/><i/><i/></div><span>{lead.name || 'Sample business'} · conceptual preview</span><span>↗</span></div>
              {view === 'after' ? <div className="after-preview"><div className="preview-nav"><span>O<span className="accent">&</span>S<span className="preview-tagline"> HOME SERVICES</span></span><span className="preview-links">Services &nbsp;&nbsp; About &nbsp;&nbsp; Contact</span></div><div className="preview-hero"><div><span className="tiny-heading">QUALITY WORK. LOCAL EXPERTS.</span><h3>Make room for <i>better.</i></h3><p>Thoughtful home services, delivered with care and craftsmanship.</p><span className="mock-button">Get a free estimate <ArrowUpRight size={12}/></span></div><div className="abstract-art"><div className="arch arch-one"/><div className="arch arch-two"/><div className="arch arch-three"/></div></div><div className="preview-footer"><span>01 / TRUSTED LOCAL SERVICE</span><span>CRAFTED WITH PURPOSE →</span></div></div> : <div className="before-preview"><div className="old-header">WELCOME TO OUR COMPANY</div><div className="old-menu">HOME &nbsp; ABOUT US &nbsp; OUR SERVICES &nbsp; CONTACT</div><div className="old-content"><h3>We Do All Kinds of Home Services!</h3><p>Welcome to our website. We are dedicated to offering the best services to our customers. Call today for more information about our services.</p><button>Click Here</button><button>Learn More</button></div><div className="old-footer">© Sample Company · Demo design</div></div>}
            </div>
            <p className="preview-caption"><MousePointer2 size={14}/> Switch between two fictional layouts. These are not screenshots or assessments of the entered website.</p>
          </section>
        </div>
        {activeTab === 'overview' ? <div className="lower-grid"><section className="panel insights"><span className="section-kicker">03 / DESIGN PRINCIPLES</span><h2>What a redesign should improve</h2><div className="insight-list">{benefits.map((item, i) => <div className="insight" key={item.title}><span className="insight-number">0{i+1}</span><div><strong>{item.title}</strong><p>{item.description}</p></div><ArrowUpRight size={18}/></div>)}</div></section><section className="cta-panel"><div className="cta-icon"><WandSparkles size={23}/></div><span className="section-kicker">READY TO REFRAME?</span><h2>Good design is good business.</h2><p>Turn a dated online presence into a customer-friendly experience with a focused modernization plan.</p><div className="cta-price"><strong>$1,500</strong><span>starting project price</span></div><button onClick={() => setActiveTab('proposal')}>Explore your proposal <ArrowRight size={17}/></button></section></div> :
        <div className="lower-grid"><section className="panel insights"><span className="section-kicker">03 / PLAN</span><h2>{submitted ? 'Your draft proposal is ready' : 'Illustrative improvement checklist'}</h2><p className="muted">These are common design recommendations, not findings from a scanned site.</p><div className="insight-list">{exampleAudit.map((item) => <div className="insight" key={item.label}><span className="checkmark"><Check size={17}/></span><div><strong>{item.label} <span className="severity">{item.severity}</span></strong><p>{item.detail}</p></div></div>)}</div></section><section className="cta-panel"><div className="cta-icon"><ClipboardCheck size={23}/></div><span className="section-kicker">PROPOSAL / DRAFT</span><h2>{lead.name || 'Your business'}</h2><p>{lead.objective}. A responsive website refresh focused on clarity, confidence, and next steps.</p><div className="cta-price"><strong>$1,500</strong><span>indicative starting price</span></div><button onClick={downloadProposal}>Download proposal <ArrowRight size={17}/></button></section></div>}
        <footer className="footer"><span>© {new Date().getFullYear()} Really ReFrame. Design with intent.</span><span>Independent project · Impeccable-inspired workflow</span></footer>
      </div>
    </main>
  </div>;
}
export default App;
