import React from 'react';
import { ArrowRight, Compass, Hammer, Layers } from 'lucide-react';
import { RouteView, StoreSettings } from '../types';
import {
  PROCESS_STAGES,
  STUDIO_CONTACT,
  STUDIO_IMAGES,
} from '../data/atelierData';

interface AboutViewProps {
  settings?: StoreSettings;
  onNavigate: (view: RouteView, sectionId?: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  settings,
  onNavigate,
}) => {
  return (
    <div className="bg-white">
      {/* Studio Story Header */}
      <section className="border-b border-[#e6e2da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#9c6b43] font-medium">
                  The Partnership · Since 2001
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl text-[#1c1b19] mt-3 leading-[1.08] [text-wrap:balance]">
                  Where Sculptural Craft Meets Architectural Execution
                </h1>
                <p className="mt-5 text-base leading-relaxed text-[#6e6a63]">
                  First uniting their creative practices in Gqeberha in 2001 on
                  hospitality interiors and film sets before establishing their
                  Hermanus atelier at 22 Long St, Victoria Square (with
                  workshop and showroom presence in Sandbaai),{' '}
                  <span className="text-[#1c1b19] font-medium">Chris Eaton</span>{' '}
                  and{' '}
                  <span className="text-[#1c1b19] font-medium">Brad Greeff</span>{' '}
                  operate a singular design house—combining raw joinery, antique
                  reinvention, and forged metalwork with full architectural
                  concept design.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#e6e2da]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                    Master Craftsman & Sculptor
                  </p>
                  <h2 className="font-serif text-2xl text-[#1c1b19] mt-1">
                    Chris Eaton
                  </h2>
                  <p className="text-sm text-[#6e6a63] mt-2 leading-relaxed">
                    Bespoke furniture maker, sculptural woodworker, and antique
                    reinvention specialist shaping 400-year-old sandblasted
                    driftwood, historic church timbers, and forged hardware.
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONTACT.chrisEmail}`}
                    className="inline-block mt-3 font-mono text-xs text-[#1c1b19] underline underline-offset-4 hover:text-[#9c6b43]"
                  >
                    {STUDIO_CONTACT.chrisEmail}
                  </a>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                    Principal Architectural Designer
                  </p>
                  <h2 className="font-serif text-2xl text-[#1c1b19] mt-1">
                    Brad Greeff
                  </h2>
                  <p className="text-sm text-[#6e6a63] mt-2 leading-relaxed">
                    Principal at{' '}
                    <span className="text-[#1c1b19] font-medium">
                      BBG Architectural Design & Project Management
                    </span>
                    —directing 3D concept design, structural coordination, and
                    turnkey residential and hospitality execution.
                  </p>
                  <a
                    href={STUDIO_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 font-mono text-xs text-[#1c1b19] underline underline-offset-4 hover:text-[#9c6b43]"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="flex-1 bg-[#f6f4f0] p-3 flex flex-col">
                <div className="flex-1 min-h-[300px] overflow-hidden">
                  <img
                    src={
                      settings?.editorialImages?.craftsmanWorkshop ||
                      STUDIO_IMAGES.trestleDiningSuite
                    }
                    alt="Eaton's Guys of Design Hermanus showroom dining suite with handcrafted solid timber trestle table and bouclé chairs"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="pt-3 text-xs font-serif italic text-[#6e6a63]">
                  Fig. 02 — Handcrafted solid timber trestle table, tailored
                  bouclé seating, and custom interiors curated at our 22 Long St,
                  Victoria Square showroom in Hermanus (with workshop and
                  showroom presence in Sandbaai).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural & Top Billing Showcase */}
      <section className="border-b border-[#e6e2da] bg-[#f6f4f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 bg-white border border-[#e6e2da] p-8 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                Televised Architectural Feature
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] leading-tight">
                BBG Architectural Design & <span className="italic">Top Billing</span>{' '}
                Container Home Innovation
              </h2>
              <p className="text-sm leading-relaxed text-[#6e6a63]">
                Featured on South Africa’s flagship design programme{' '}
                <span className="italic text-[#1c1b19]">Top Billing</span>, Brad
                Greeff’s Cape Town shipping-container residence demonstrated how
                repurposed industrial steel structures can be transformed into
                sun-drenched, thermally balanced contemporary living spaces.
              </p>
              <div className="pt-4 border-t border-[#e6e2da] space-y-3 text-xs text-[#1c1b19]">
                <div className="flex items-start gap-3">
                  <Compass className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                  <span>
                    3D architectural visualisations & spatial flow modelling
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                  <span>
                    Adaptive reuse of shipping containers, steel & coastal timber
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Hammer className="w-4 h-4 text-[#9c6b43] shrink-0 mt-0.5" />
                  <span>
                    Seamless integration with custom Eaton’s joinery & metalwork
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
                Sustainability & Antique Reinvention
              </p>
              <h3 className="font-serif text-3xl text-[#1c1b19]">
                Preserving Provenance, Rejecting Disposable Culture
              </h3>
              <p className="text-base leading-relaxed text-[#6e6a63]">
                Whether stripping back a 19th-century Cape stinkwood armchair,
                rescuing structural Oregon Pine beams from demolished heritage
                halls, or sandblasting a 400-year-old driftwood limb washed onto
                Walker Bay shores, our Hermanus & Sandbaai bench treats every material as
                irreplaceable.
              </p>
              <p className="text-base leading-relaxed text-[#6e6a63]">
                Because our showroom, woodshop, upholstery bay, and metal forge
                sit alongside BBG’s architectural drafting table, clients work
                with one cohesive team from initial site sketch to the final
                hand-forged brass pull on their kitchen island.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1c1b19] hover:bg-[#35322e] text-white text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <span>Discuss an Architectural or Interior Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="px-6 py-3 border border-[#1c1b19] text-[#1c1b19] hover:bg-white text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  View Current Showroom Stock
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Atelier Process Timeline */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 lg:py-24">
          <div className="pb-8 border-b border-[#e6e2da]">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#9c6b43] font-medium">
              From Sketch to Installation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1c1b19] mt-2">
              The 4-Stage Atelier Process
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="bg-[#f6f4f0] border border-[#e6e2da] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#9c6b43] tabular-nums">
                    Stage {stage.step}
                  </span>
                  <h3 className="font-serif text-2xl text-[#1c1b19] mt-2">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6e6a63]">
                    {stage.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
