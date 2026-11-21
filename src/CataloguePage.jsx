import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, GraduationCap, Briefcase, Heart, Check } from 'lucide-react';
import { CATALOGUE_CATEGORIES, CATALOGUE_ITEMS, priceUSD, priceZAR, formatUSD, formatZAR, USD_ZAR_RATE } from './catalogueData.js';
import { track } from './analytics.js';

const WHATSAPP_NUMBER = '27810350664';

// One accent colour per category, all taken from the brand palette
const CATEGORY_STYLE = {
  education: { icon: GraduationCap, accent: '#2596be', tint: 'rgba(37,150,190,0.10)' },
  business: { icon: Briefcase, accent: '#c8902f', tint: 'rgba(220,165,76,0.14)' },
  faith: { icon: Heart, accent: '#4f8a72', tint: 'rgba(79,138,114,0.12)' },
};

const CataloguePage = ({ onBack, onContact, BrandLogo, WhatsAppIcon, catalogueLink }) => {
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const enquireLink = (item) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello Unfolding Capacity, I'd like to find out more about "${item.title}".`)}`;

  const tabs = [{ id: 'all', label: 'All programmes' }, ...CATALOGUE_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))];
  const shownCategories = filter === 'all' ? CATALOGUE_CATEGORIES : CATALOGUE_CATEGORIES.filter((c) => c.id === filter);

  return (
    <div className="min-h-screen bg-[#f6f8fa] text-slate-900 font-sans selection:bg-[#dca54c]/30 selection:text-slate-900">
      {/* Top bar */}
      <nav className="fixed top-0 w-full z-[100] bg-white/95 backdrop-blur-xl shadow-sm py-4 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={onBack}>
            <BrandLogo className="h-16 w-auto" />
          </div>
          <button onClick={onBack} className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-[#0B1320] transition-colors bg-white px-5 py-2.5 rounded-full border border-slate-200 hover:border-slate-300">
            <ArrowLeft size={16} /> Back to Home
          </button>
        </div>
      </nav>

      {/* Header band */}
      <header className="relative overflow-hidden bg-[#0B1320] pt-40 pb-20 lg:pb-24">
        <svg aria-hidden="true" className="absolute -right-24 -top-24 w-[640px] h-[640px] opacity-[0.10] pointer-events-none" viewBox="0 0 200 200" fill="none" stroke="#2596be" strokeWidth="0.6">
          {[20, 36, 52, 68, 84, 100].map((r) => <circle key={r} cx="150" cy="50" r={r} />)}
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#dca54c]/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-6xl font-serif text-white tracking-tight leading-[1.1] mb-6">
              Programmes that <span className="italic text-[#dca54c]">build</span> leaders and strengthen organisations
            </h1>
            <p className="text-slate-300 text-lg font-light leading-relaxed max-w-2xl">
              Choose a programme for your school, business or ministry. Every price is a starting point, and we shape the final engagement around your team.
            </p>
          </div>

          <div className="mt-10 inline-flex flex-wrap gap-2 p-1.5 rounded-3xl bg-white/[0.06] border border-white/10" role="tablist" aria-label="Catalogue categories">
            {tabs.map((t) => {
              const active = filter === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => { setFilter(t.id); setOpenId(null); }}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dca54c] ${active ? 'bg-[#dca54c] text-[#0B1320] font-semibold' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        {shownCategories.map((cat) => {
          const items = CATALOGUE_ITEMS.filter((i) => i.category === cat.id);
          const { icon: Icon, accent, tint } = CATEGORY_STYLE[cat.id];
          return (
            <section key={cat.id} className="mb-20 last:mb-10" aria-labelledby={`cat-${cat.id}`}>
              <div className="flex items-center gap-5 mb-9">
                <div className="w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center" style={{ background: tint, color: accent }}>
                  <Icon size={26} />
                </div>
                <div className="min-w-0">
                  <h2 id={`cat-${cat.id}`} className="text-2xl lg:text-3xl font-serif text-[#0B1320] leading-tight">{cat.label}</h2>
                  <p className="text-slate-500 font-light mt-1">{cat.blurb}</p>
                </div>
                <span className="hidden sm:block ml-auto text-sm text-slate-400 whitespace-nowrap">{items.length} programmes</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {items.map((item) => {
                  const open = openId === item.id;
                  return (
                    <article key={item.id} className="relative bg-white rounded-2xl border border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_36px_rgba(15,23,42,0.08)] transition-shadow duration-300 flex flex-col overflow-hidden">
                      <div className="h-1.5 w-full" style={{ background: accent }} />

                      <div className="p-7 pb-5 flex flex-col flex-1">
                        <span className="inline-flex items-center gap-2 self-start text-xs font-medium text-slate-500 mb-4">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: accent }} />
                          {item.format}
                        </span>
                        <h3 className="text-[1.35rem] font-serif text-[#0B1320] leading-snug mb-3">{item.title}</h3>
                        <p className="text-slate-500 font-light leading-relaxed">{item.tagline}</p>
                      </div>

                      {/* Expandable details */}
                      <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                        <div className="overflow-hidden">
                          <div className="px-7 pb-5 text-[0.95rem] text-slate-600 leading-relaxed space-y-3">
                            <div className="h-px bg-slate-100 mb-4" />
                            {item.description.map((p, i) => <p key={i}>{p}</p>)}
                            {item.idealFor && (
                              <p className="flex gap-2.5 items-start rounded-xl p-3.5 text-slate-700" style={{ background: tint }}>
                                <Check size={16} className="mt-1 shrink-0" style={{ color: accent }} />
                                <span><span className="font-semibold text-[#0B1320]">Ideal for: </span>{item.idealFor}</span>
                              </p>
                            )}
                            {item.investmentNote && <p className="text-slate-500 italic text-sm">{item.investmentNote}</p>}
                          </div>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="mx-7 mb-5 rounded-xl bg-slate-50 border border-slate-100 px-5 py-4">
                        <div className="text-xs text-slate-500 mb-0.5">Starting from</div>
                        <div className="text-[1.9rem] leading-none font-semibold text-[#0B1320] tracking-tight tabular-nums">{formatUSD(priceUSD(item))}</div>
                        <div className="mt-1.5 text-sm text-slate-500 tabular-nums">{formatZAR(priceZAR(item))} <span className="text-slate-400">ZAR</span></div>
                      </div>

                      <div className="px-7 pb-7 flex flex-col gap-3">
                        <a
                          href={enquireLink(item)}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => track('catalogue_enquire', { item: item.title })}
                          className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-full bg-[#25D366] text-[#0B1320] text-sm font-semibold hover:bg-[#1fbd5a] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1320]"
                        >
                          <WhatsAppIcon /> Enquire on WhatsApp
                        </a>
                        <button
                          onClick={() => setOpenId(open ? null : item.id)}
                          aria-expanded={open}
                          className="inline-flex items-center justify-center gap-1.5 py-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1320] transition-colors"
                        >
                          {open ? 'Hide details' : 'View details'}
                          <ChevronDown size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}

        <p className="text-center text-sm text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Prices are starting prices. US dollar amounts are converted at about R{USD_ZAR_RATE.toFixed(2)} to US$1 and may change with the exchange rate. We confirm the final investment once we understand your needs.
        </p>

        <div className="relative overflow-hidden rounded-3xl bg-[#0B1320] text-white p-10 lg:p-14 text-center">
          <svg aria-hidden="true" className="absolute -left-20 -bottom-24 w-[420px] h-[420px] opacity-[0.10] pointer-events-none" viewBox="0 0 200 200" fill="none" stroke="#dca54c" strokeWidth="0.6">
            {[20, 36, 52, 68, 84].map((r) => <circle key={r} cx="50" cy="150" r={r} />)}
          </svg>
          <div className="relative">
            <h2 className="text-3xl lg:text-4xl font-serif mb-4">Need something tailored?</h2>
            <p className="text-slate-300 font-light max-w-2xl mx-auto mb-8">Every organisation is different. Tell us about your context and we will shape an engagement that fits.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={onContact} className="px-8 py-4 bg-[#dca54c] text-[#0B1320] rounded-full font-semibold text-sm hover:bg-white transition-colors">Send an enquiry</button>
              <a href={catalogueLink} target="_blank" rel="noreferrer" className="px-8 py-4 bg-white/10 border border-white/25 rounded-full font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-white hover:text-[#0B1320] transition-colors">
                <WhatsAppIcon /> Open our WhatsApp catalogue <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CataloguePage;
