import React, { useMemo, useState } from 'react';
import { X, Search, MapPin, Clock, Phone, Globe, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  BAHRAIN_LOCATIONS,
  DirectoryCategory,
  PORTAL_CATEGORIES,
  VENUE_LISTINGS,
  VenueListing,
} from '../data/bahrainDirectory';

interface DirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory: DirectoryCategory;
  initialQuery?: string;
  onSelectVenue: (venue: VenueListing) => void;
}

export const DirectoryModal: React.FC<DirectoryModalProps> = ({
  isOpen,
  onClose,
  initialCategory,
  initialQuery = '',
  onSelectVenue,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<DirectoryCategory>(initialCategory);
  const [selectedLocation, setSelectedLocation] = useState<string>('Anywhere');
  const [searchText, setSearchText] = useState<string>(initialQuery);

  React.useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  React.useEffect(() => {
    setSearchText(initialQuery);
  }, [initialQuery]);

  const filteredVenues = useMemo(() => {
    return VENUE_LISTINGS.filter((venue) => {
      const matchesCat =
        selectedCategory === 'All' || venue.categories.includes(selectedCategory);
      const matchesLoc =
        selectedLocation === 'Anywhere' ||
        venue.district.toLowerCase() === selectedLocation.toLowerCase() ||
        venue.location.toLowerCase().includes(selectedLocation.toLowerCase());
      const q = searchText.trim().toLowerCase();
      const matchesQuery =
        !q ||
        venue.name.toLowerCase().includes(q) ||
        venue.location.toLowerCase().includes(q) ||
        venue.services.toLowerCase().includes(q) ||
        venue.categories.some((c) => c.toLowerCase().includes(q));
      return matchesCat && matchesLoc && matchesQuery;
    });
  }, [selectedCategory, selectedLocation, searchText]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Click Bahrain Quick Search Directory"
    >
      <div className="bg-white w-full max-w-[1120px] max-h-[92vh] sm:max-h-[88vh] flex flex-col border border-zinc-200 shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-zinc-200 flex items-center justify-between gap-4 bg-white">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#D32222]">
              CLICKBAHRAIN.COM · QUICK SEARCH
            </p>
            <h3 className="font-serif text-xl sm:text-2xl text-zinc-900 mt-0.5">
              Bahrain Salons, Spas &amp; Clinics Directory
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close directory"
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-zinc-400 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Search Filter Controls */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-zinc-50 border-b border-zinc-200 grid grid-cols-1 sm:grid-cols-[1.2fr_1fr_1fr_auto] gap-3 items-end">
          <div>
            <label className="block font-mono text-[10px] tracking-[0.12em] uppercase text-zinc-500 mb-1.5">
              Search Name or Service
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="e.g. Moroccan Bath, Juffair, Dessange..."
                className="w-full bg-white border border-zinc-300 pl-9 pr-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#6E008E]"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[10px] tracking-[0.12em] uppercase text-zinc-500 mb-1.5">
              Select Type
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as DirectoryCategory)}
              className="w-full bg-white border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#6E008E]"
            >
              {PORTAL_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-mono text-[10px] tracking-[0.12em] uppercase text-zinc-500 mb-1.5">
              and Location
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full bg-white border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#6E008E]"
            >
              {BAHRAIN_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedLocation('Anywhere');
              setSearchText('');
            }}
            className="bg-[#D32222] hover:bg-[#b31b1b] text-white px-5 py-2.5 text-xs font-mono uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap h-[42px]"
          >
            Reset
          </button>
        </div>

        {/* All 11 Category Tabs */}
        <div className="px-4 sm:px-6 py-3 border-b border-zinc-200 flex items-center gap-2 overflow-x-auto bg-white">
          {PORTAL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#D32222] text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-white">
          <div>
            <div className="flex items-center justify-between mb-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 tabular-nums">
                  Showing {filteredVenues.length} {filteredVenues.length === 1 ? 'listing' : 'listings'}
                </p>
                <span className="text-xs text-zinc-500">
                  Click any venue for full details
                </span>
              </div>

              {filteredVenues.length === 0 ? (
                <div className="py-14 text-center border border-zinc-200 bg-zinc-50 px-6">
                  <p className="font-serif text-xl text-zinc-900">
                    Sorry, there are no salons found with your search keywords.
                  </p>
                  <p className="text-sm text-zinc-600 mt-1.5">
                    Try switching the district to &ldquo;Anywhere&rdquo; or clearing the search term.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All');
                      setSelectedLocation('Anywhere');
                      setSearchText('');
                    }}
                    className="mt-5 bg-[#D32222] hover:bg-[#b31b1b] text-white px-5 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    View all listings
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredVenues.map((venue) => (
                    <div
                      key={venue.id}
                      onClick={() => onSelectVenue(venue)}
                      className="border border-zinc-200 p-4 hover:border-[#6E008E] transition-colors cursor-pointer bg-white flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start gap-3.5">
                          <div className="w-[104px] h-[70px] border border-zinc-200 bg-white shrink-0 flex items-center justify-center p-1.5 overflow-hidden">
                            {venue.logoUrl ? (
                              <img
                                src={venue.logoUrl}
                                alt={`${venue.name} logo`}
                                referrerPolicy="no-referrer"
                                className="max-w-full max-h-full object-contain"
                              />
                            ) : (
                              <span className="font-mono text-[9px] text-zinc-400 uppercase text-center">
                                NO PHOTO
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="font-mono text-[9px] tracking-[0.1em] uppercase text-[#CC007A] truncate">
                                {venue.categories.join(' · ')}
                              </div>
                              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            </div>
                            <h4 className="font-archivo font-bold uppercase text-[15px] leading-snug tracking-tight text-[#D32222] mt-0.5">
                              {venue.name}
                            </h4>
                            <div className="mt-1.5 space-y-0.5 text-[11px] text-zinc-600">
                              <div className="flex items-center gap-1.5 truncate">
                                <MapPin className="w-3 h-3 text-zinc-400 shrink-0" />
                                <span className="truncate">{venue.location}</span>
                              </div>
                              <div className="flex items-center gap-1.5 truncate">
                                <Phone className="w-3 h-3 text-zinc-400 shrink-0" />
                                <span className="tabular-nums truncate">{venue.contact}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-zinc-500">
                          <Clock className="w-3 h-3 text-zinc-400 shrink-0" />
                          <span className="truncate">{venue.timings}</span>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-zinc-600 line-clamp-2">
                          {venue.services}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-zinc-100 flex items-center justify-between">
                        <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-500">
                          {venue.badgeText}
                        </span>
                        <span className="text-xs font-medium text-[#6E008E]">
                          View details →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface VenueDetailModalProps {
  venue: VenueListing | null;
  onClose: () => void;
}

export const VenueDetailModal: React.FC<VenueDetailModalProps> = ({ venue, onClose }) => {
  if (!venue) return null;

  const cleanWebsite = venue.website
    ? venue.website.startsWith('http')
      ? venue.website
      : `https://${venue.website}`
    : null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={venue.name}
    >
      <div className="bg-white w-full max-w-lg border border-zinc-200 shadow-2xl overflow-hidden">
        <div className="px-6 py-5 bg-[#6E008E] text-white flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/80">
              {venue.categories.join(' · ')}
            </p>
            <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-tight leading-none mt-1.5">
              {venue.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close venue details"
            className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {venue.logoUrl && (
            <div className="border border-zinc-200 bg-zinc-50 p-3 flex items-center justify-center">
              <img
                src={venue.logoUrl}
                alt={`${venue.name} official logo`}
                referrerPolicy="no-referrer"
                className="max-h-20 w-auto object-contain"
              />
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 text-sm border-b border-zinc-200 pb-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#6E008E] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                  Location
                </div>
                <div className="text-zinc-900">{venue.location}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#6E008E] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                  Timings
                </div>
                <div className="text-zinc-900">{venue.timings}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#6E008E] shrink-0 mt-0.5" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                  Contact
                </div>
                <div className="text-zinc-900 tabular-nums">{venue.contact}</div>
              </div>
            </div>
            {venue.website && (
              <div className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-[#6E008E] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                    Website
                  </div>
                  <a
                    href={cleanWebsite || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#D32222] hover:underline break-all"
                  >
                    {venue.website}
                  </a>
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 mb-2">
              Services &amp; Treatments
            </div>
            <p className="text-sm leading-relaxed text-zinc-700">{venue.services}</p>
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            <a
              href={`tel:${venue.contact.replace(/[^+\d]/g, '')}`}
              className="flex-1 bg-[#D32222] hover:bg-[#b31b1b] text-white py-3 px-5 text-center text-sm font-medium transition-colors"
            >
              Call Venue
            </a>
            <button
              type="button"
              onClick={onClose}
              className="border border-zinc-300 hover:border-zinc-500 text-zinc-800 py-3 px-5 text-sm font-medium transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Ladies Salon');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Click Bahrain"
    >
      <div className="bg-white w-full max-w-md border border-zinc-200 shadow-2xl overflow-hidden">
        <div className="px-6 py-5 bg-[#6E008E] text-white flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/80">
              CLICKBAHRAIN.COM
            </p>
            <h3 className="font-serif text-2xl mt-0.5">Contact &amp; Venue Submission</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            aria-label="Close contact dialog"
            className="w-9 h-9 flex items-center justify-center border border-white/25 text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#6E008E] mx-auto" />
              <h4 className="font-serif text-xl text-zinc-900">Request Received</h4>
              <p className="text-sm text-zinc-600">
                Thank you. Our Bahrain directory team will review details for{' '}
                <span className="font-medium text-zinc-900">{businessName}</span> and reply to{' '}
                <span className="font-medium text-zinc-900">{email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setBusinessName('');
                  setEmail('');
                  setNotes('');
                  onClose();
                }}
                className="mt-4 bg-[#D32222] text-white px-5 py-2.5 text-sm font-medium cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 mb-1">
                  Salon, Spa, Clinic, or Store Name *
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Allure Salon"
                  className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#6E008E]"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 mb-1">
                  Contact Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="info@yourvenue.bh"
                  className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#6E008E]"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#6E008E]"
                >
                  {PORTAL_CATEGORIES.filter((c) => c.id !== 'All').map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-500 mb-1">
                  District, Timings &amp; Services
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="District in Bahrain, phone number, hours, and services..."
                  className="w-full border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-[#6E008E]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D32222] hover:bg-[#b31b1b] text-white py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                Submit Listing Request →
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
