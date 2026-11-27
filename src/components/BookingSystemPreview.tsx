import { useState } from 'react';
import { Plane, Building2, CreditCard, MapPin, Check } from 'lucide-react';

type TabKey = 'flights' | 'hotels' | 'checkout';

const SEATS = ['14A', '14B', '14C', '15A', '15B', '15C'] as const;

export function BookingSystemPreview() {
  const [activeTab, setActiveTab] = useState<TabKey>('flights');
  const [selectedSeat, setSelectedSeat] = useState<string>('14A');
  const [roomCount, setRoomCount] = useState<number>(2);

  const flightFare = 42800;
  const seatFee = selectedSeat.endsWith('A') || selectedSeat.endsWith('C') ? 1200 : 0;
  const hotelTotal = roomCount * 11400;
  const grandTotal = flightFare + seatFee + hotelTotal;

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#11141c] p-6">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <p className="text-[13px] font-medium text-[#eef0f5]">
            Travel booking state preview
          </p>
          <p className="font-mono text-[12px] text-[#7a8296] mt-0.5">
            Next.js · Zustand · Razorpay
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1a1e28] px-2.5 py-1 font-mono text-[12px] text-[#4cc38a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" />
          Synced
        </span>
      </div>

      {/* Tab switcher */}
      <div
        role="tablist"
        aria-label="Booking workflow modules"
        className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-[#07080d] p-1 border border-white/[0.06]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'flights'}
          onClick={() => setActiveTab('flights')}
          className={`flex items-center justify-center gap-2 rounded-md px-3 py-2 text-[13px] font-medium transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
            activeTab === 'flights'
              ? 'bg-[#1a1e28] text-[#eef0f5]'
              : 'text-[#7a8296] hover:text-[#a3a9b8]'
          }`}
        >
          <Plane className="h-4 w-4" strokeWidth={1.5} />
          Flights
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'hotels'}
          onClick={() => setActiveTab('hotels')}
          className={`flex items-center justify-center gap-2 rounded-md px-3 py-2 text-[13px] font-medium transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
            activeTab === 'hotels'
              ? 'bg-[#1a1e28] text-[#eef0f5]'
              : 'text-[#7a8296] hover:text-[#a3a9b8]'
          }`}
        >
          <Building2 className="h-4 w-4" strokeWidth={1.5} />
          Hotels
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'checkout'}
          onClick={() => setActiveTab('checkout')}
          className={`flex items-center justify-center gap-2 rounded-md px-3 py-2 text-[13px] font-medium transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
            activeTab === 'checkout'
              ? 'bg-[#1a1e28] text-[#eef0f5]'
              : 'text-[#7a8296] hover:text-[#a3a9b8]'
          }`}
        >
          <CreditCard className="h-4 w-4" strokeWidth={1.5} />
          Checkout
        </button>
      </div>

      {/* Tab content */}
      <div className="mt-4 min-h-[224px]">
        {activeTab === 'flights' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#07080d] p-4 border border-white/[0.06]">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[12px] text-[#7a8296]">Multi-city route</span>
                  <div className="mt-1 flex items-center gap-2 text-[15px] font-medium text-[#eef0f5] tabular-nums">
                    <span>DEL</span>
                    <span className="text-[#7a8296]">→</span>
                    <span>DXB</span>
                    <span className="text-[#7a8296]">→</span>
                    <span>LHR</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-mono text-[12px] text-[#7a8296]">Base fare</span>
                  <p className="mt-1 font-mono text-[15px] font-medium text-[#eef0f5] tabular-nums">
                    ₹42,800
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[13px] text-[#a3a9b8]">Seat map selection</span>
                <span className="font-mono text-[12px] text-[#38bdf8] tabular-nums">
                  Seat {selectedSeat} {seatFee > 0 ? '(+₹1,200)' : '(Included)'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SEATS.map((seat) => {
                  const active = selectedSeat === seat;
                  return (
                    <button
                      key={seat}
                      type="button"
                      onClick={() => setSelectedSeat(seat)}
                      className={`rounded-lg py-2 font-mono text-[13px] tabular-nums border transition-colors duration-150 ease-unslop focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] ${
                        active
                          ? 'bg-[#1a1e28] border-[#38bdf8] text-[#eef0f5]'
                          : 'bg-[#07080d] border-white/[0.08] text-[#a3a9b8] hover:text-[#eef0f5] hover:border-white/[0.16]'
                      }`}
                    >
                      {seat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hotels' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#07080d] p-4 border border-white/[0.06]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[15px] font-medium text-[#eef0f5]">
                    Kensington Court Suites
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[13px] text-[#a3a9b8]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8b93a7]" strokeWidth={1.5} />
                    <span>London · Maps pin verified</span>
                  </p>
                </div>
                <span className="shrink-0 whitespace-nowrap font-mono text-[13px] text-[#eef0f5] tabular-nums">
                  ₹11,400 / room
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#07080d] p-4 border border-white/[0.06] flex items-center justify-between">
              <div>
                <p className="text-[14px] text-[#eef0f5]">Room combination</p>
                <p className="text-[12px] text-[#7a8296]">Dynamic inventory pricing</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRoomCount((c) => Math.max(1, c - 1))}
                  aria-label="Decrease rooms"
                  className="h-8 w-8 rounded-lg bg-[#1a1e28] border border-white/[0.08] text-[#eef0f5] font-mono text-[14px] hover:bg-[#232836] transition-colors duration-150 ease-unslop"
                >
                  -
                </button>
                <span className="w-8 text-center font-mono text-[14px] text-[#eef0f5] tabular-nums">
                  {roomCount}
                </span>
                <button
                  type="button"
                  onClick={() => setRoomCount((c) => Math.min(4, c + 1))}
                  aria-label="Increase rooms"
                  className="h-8 w-8 rounded-lg bg-[#1a1e28] border border-white/[0.08] text-[#eef0f5] font-mono text-[14px] hover:bg-[#232836] transition-colors duration-150 ease-unslop"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-1 text-[13px]">
              <span className="text-[#a3a9b8]">Stay subtotal</span>
              <span className="font-mono text-[#eef0f5] tabular-nums">
                ₹{hotelTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        )}

        {activeTab === 'checkout' && (
          <div className="space-y-3">
            <div className="rounded-xl bg-[#07080d] p-4 border border-white/[0.06] space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#a3a9b8]">Flight (DEL → DXB → LHR)</span>
                <span className="font-mono text-[#eef0f5] tabular-nums">
                  ₹{flightFare.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#a3a9b8]">Seat {selectedSeat}</span>
                <span className="font-mono text-[#eef0f5] tabular-nums">
                  ₹{seatFee.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#a3a9b8]">Hotel ({roomCount} {roomCount === 1 ? 'room' : 'rooms'})</span>
                <span className="font-mono text-[#eef0f5] tabular-nums">
                  ₹{hotelTotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="pt-2.5 border-t border-white/[0.08] flex items-center justify-between text-[14px] font-medium">
                <span className="text-[#eef0f5]">Unified total</span>
                <span className="font-mono text-[#38bdf8] tabular-nums">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#1a1e28] px-4 py-3 border border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2 text-[13px] text-[#eef0f5]">
                <Check className="h-4 w-4 text-[#4cc38a]" strokeWidth={1.5} />
                Razorpay webhook verified
              </div>
              <span className="font-mono text-[12px] text-[#7a8296]">INR</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
