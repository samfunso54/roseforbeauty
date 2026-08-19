import React, { useState } from 'react';
import { X, Ruler, Sparkles, HelpCircle, MessageCircle, Check } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'necklaces' | 'rings' | 'bracelets';
}

export function SizeGuideModal({ isOpen, onClose, initialTab = 'necklaces' }: SizeGuideModalProps) {
  const [activeTab, setActiveTab] = useState<'necklaces' | 'rings' | 'bracelets'>(initialTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-60 overflow-y-auto flex items-center justify-center p-3 sm:p-6">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-[#111111] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/10 z-10 animate-in fade-in zoom-in-95 duration-200 text-[#F5F5F0] my-auto">
        
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059]">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[#C5A059] text-[10px] uppercase tracking-[0.2em] font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Atelier Sizing Guide</span>
              </div>
              <h3 className="font-serif text-2xl text-white font-light">
                Find Your Perfect Fit
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Size Guide"
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#C5A059] hover:text-black border border-white/10 flex items-center justify-center text-stone-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 bg-[#161616] p-1.5 gap-1">
          {[
            { id: 'necklaces', label: 'Necklace Lengths' },
            { id: 'rings', label: 'Ring Sizing' },
            { id: 'bracelets', label: 'Bracelet & Cuffs' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-[#C5A059] text-black font-bold shadow-md'
                  : 'text-stone-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto space-y-6">
          
          {/* TAB 1: NECKLACE LENGTHS */}
          {activeTab === 'necklaces' && (
            <div className="space-y-6">
              <p className="text-xs text-stone-300 font-light leading-relaxed">
                Accessories by Rose necklaces are designed with adjustable extension loops for versatile styling across different necklines and silhouettes.
              </p>

              {/* Visual Length Chart */}
              <div className="bg-[#161616] p-5 rounded-2xl border border-white/10 space-y-4">
                <h4 className="text-xs font-serif text-[#C5A059] uppercase tracking-wider font-semibold">
                  Standard Chain Proportions
                </h4>

                <div className="space-y-3">
                  {[
                    { length: '14" (35 cm)', name: 'Collar', desc: 'Wraps snugly around the base of the throat. Ideal for open-collar shirts or V-necks.' },
                    { length: '16" (40 cm)', name: 'Choker', desc: 'Rests delicately against the collarbone. Quintessential classic for everyday diamonds.' },
                    { length: '18" (45 cm)', name: 'Princess (Signature)', desc: 'Our most sought-after heirloom length. Hangs just below the collarbone; suits almost any neckline.' },
                    { length: '20" (50 cm)', name: 'Matinee', desc: 'Extends between the collarbone and bust line. Superb for pendant layering.' },
                    { length: '24" (60 cm)', name: 'Opera', desc: 'Cascades gracefully near the lower breastbone. Creates a dramatic elongated silhouette.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 bg-[#111111] rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#C5A059] w-24 shrink-0">{item.length}</span>
                        <div>
                          <strong className="text-xs text-white font-medium">{item.name}</strong>
                          <p className="text-[11px] text-stone-400 font-light leading-tight mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-[#C5A059]/10 rounded-2xl border border-[#C5A059]/20 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <p className="text-xs text-stone-300 font-light leading-relaxed">
                  <strong>Atelier Tip:</strong> If you are planning a stacked look, pair an <strong>16&Prime; Choker</strong> with an <strong>18&Prime; or 20&Prime; Princess pendant</strong> for seamless dimension.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: RING SIZING */}
          {activeTab === 'rings' && (
            <div className="space-y-6">
              <p className="text-xs text-stone-300 font-light leading-relaxed">
                We utilize international standard sizing for all bespoke and eternity solitaire rings. All pieces are crafted with comfort-fit curved inner bands.
              </p>

              {/* Ring Conversion Table */}
              <div className="bg-[#161616] rounded-2xl border border-white/10 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111111] text-stone-400 uppercase tracking-wider text-[10px] border-b border-white/10">
                    <tr>
                      <th className="p-3.5 font-semibold text-[#C5A059]">US Size</th>
                      <th className="p-3.5 font-semibold">UK / AU</th>
                      <th className="p-3.5 font-semibold">EU Size</th>
                      <th className="p-3.5 font-semibold">Inside Diameter (mm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono text-stone-300">
                    {[
                      { us: 'US 5', uk: 'J ½', eu: '49', mm: '15.7 mm' },
                      { us: 'US 6', uk: 'L ½', eu: '52', mm: '16.5 mm' },
                      { us: 'US 7', uk: 'N ½', eu: '54', mm: '17.3 mm' },
                      { us: 'US 8', uk: 'P ½', eu: '57', mm: '18.1 mm' },
                      { us: 'US 9', uk: 'R ½', eu: '59', mm: '19.0 mm' },
                      { us: 'US 10', uk: 'T ½', eu: '62', mm: '19.8 mm' }
                    ].map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="p-3.5 font-bold text-white">{row.us}</td>
                        <td className="p-3.5">{row.uk}</td>
                        <td className="p-3.5">{row.eu}</td>
                        <td className="p-3.5 text-[#C5A059]">{row.mm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* How to Measure At Home */}
              <div className="bg-[#111111] p-5 rounded-2xl border border-white/5 space-y-3">
                <h4 className="text-xs font-semibold text-[#C5A059] uppercase tracking-wider flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>How to Measure at Home</span>
                </h4>
                <ol className="list-decimal list-inside text-xs text-stone-300 space-y-2 font-light">
                  <li>Wrap a strip of non-stretch paper or string around the base of your intended finger.</li>
                  <li>Mark the spot where the paper meets and measure the exact length in millimeters with a ruler.</li>
                  <li>Divide by 3.14 to find the diameter, or match your circumference against our chart above.</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 3: BRACELET SIZING */}
          {activeTab === 'bracelets' && (
            <div className="space-y-6">
              <p className="text-xs text-stone-300 font-light leading-relaxed">
                Our tennis bracelets and sculpted bangles are measured by wrist circumference to ensure effortless daily wear without slipping.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { size: 'Small', fit: '6.0" - 6.5" (15 - 16.5 cm)', desc: 'Petite wrist profile with snug drape.' },
                  { size: 'Medium (Standard)', fit: '7.0" (17.8 cm)', desc: 'Standard luxury drape with comfortable movement.' },
                  { size: 'Large', fit: '7.5" - 8.0" (19 - 20.3 cm)', desc: 'Generous drape for effortless stacking.' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-[#161616] p-4 rounded-2xl border border-white/10 space-y-1.5">
                    <h5 className="font-serif text-sm font-semibold text-[#C5A059]">{item.size}</h5>
                    <p className="font-mono text-xs text-white">{item.fit}</p>
                    <p className="text-[11px] text-stone-400 font-light leading-tight">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer with Direct Concierge Link */}
        <div className="p-6 border-t border-white/10 bg-[#161616] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-stone-400 text-center sm:text-left">
            <span>Unsure about your exact fit? Our atelier offers complimentary resizing.</span>
          </div>

          <a
            href="https://wa.me/2348067978367?text=Hello%20Accessories%20by%20Rose%2C%20I%20would%20like%20assistance%20with%20custom%20jewelry%20sizing"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-2 transition-colors shadow-md shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Consult Concierge</span>
          </a>
        </div>

      </div>
    </div>
  );
}
