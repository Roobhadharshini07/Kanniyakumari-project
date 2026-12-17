import React from 'react';
import { Compass, Layers, LocateFixed, Map, Minus, Plus } from 'lucide-react';
import type { BlockSummary } from '../types';

interface MapPlaceholderProps {
  block: BlockSummary;
}

/**
 * Reserved Map Integration Container for Kanniyakumari District Map.
 * Leaves clean space inside `#kanniyakumari-map-container` so Leaflet / Mapbox / Google Maps
 * can be mounted directly later without layout changes.
 */
export const MapPlaceholder: React.FC<MapPlaceholderProps> = ({ block }) => {
  return (
    <section className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
            <Map className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Kanniyakumari District Map
            </h2>
            <p className="text-[11px] font-medium text-slate-500">
              {block.totalVillages} Villages • {block.urgentVillages} Urgent Needs
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Map Slot Ready
        </span>
      </div>

      {/* Reserved Map Canvas Area */}
      <div
        id="kanniyakumari-map-container"
        data-map-slot="kanniyakumari-district"
        className="map-slot-grid relative flex min-h-[290px] flex-1 flex-col items-center justify-center p-5 sm:min-h-[320px]"
      >
        {/* Top-right Map Toolbar Controls (matching Image 2 aesthetic, ready to wire to map SDK) */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/95 shadow-xs">
            <button
              type="button"
              title="Zoom In (Connect map SDK)"
              className="flex h-8 w-8 items-center justify-center border-b border-slate-100 text-slate-600 hover:bg-slate-50"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              title="Zoom Out (Connect map SDK)"
              className="flex h-8 w-8 items-center justify-center text-slate-600 hover:bg-slate-50"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            title="Center District (Connect map SDK)"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white/95 text-slate-600 shadow-xs hover:bg-slate-50"
          >
            <LocateFixed className="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Map Layers (Connect map SDK)"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white/95 text-slate-600 shadow-xs hover:bg-slate-50"
          >
            <Layers className="h-4 w-4" />
          </button>
          <button
            type="button"
            title="Compass"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white/95 text-rose-500 shadow-xs hover:bg-slate-50"
          >
            <Compass className="h-4 w-4" />
          </button>
        </div>

        {/* Clean Reserved Integration Notice */}
        <div className="max-w-xs rounded-2xl border border-dashed border-slate-300 bg-white/85 px-5 py-4 text-center shadow-xs backdrop-blur-[2px]">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Map className="h-5 w-5" />
          </div>
          <p className="text-xs font-semibold text-slate-800">
            Map Integration Space Reserved
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
            Mount your interactive Kanniyakumari GIS / Leaflet / Mapbox layer inside{' '}
            <code className="rounded bg-slate-100 px-1 py-0.5 text-[10px] font-semibold text-slate-700">
              #kanniyakumari-map-container
            </code>
          </p>
        </div>

        {/* Bottom-left District Badge (from Image 2) */}
        <div className="absolute bottom-3 left-3 hidden rounded-xl border border-slate-200 bg-white/95 px-3 py-2 shadow-xs sm:block">
          <p className="text-xs font-bold text-slate-900">Kanniyakumari District</p>
          <p className="text-[11px] text-slate-500">
            • {block.totalVillages} Villages • {block.urgentVillages} Urgent Needs
          </p>
        </div>

        {/* Bottom-right Legend (from Image 1) */}
        <div className="absolute bottom-3 right-3 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-xs">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Legend
          </p>
          <div className="space-y-1 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span>Good</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span>Needs Care</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span>Urgent</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
