import React, { useState } from 'react';
import { Menu, Minus, Plus, Search, X } from 'lucide-react';
import { ClickBahrainLogo } from './components/ClickBahrainLogo';
import { EditorialPlate } from './components/EditorialPlate';
import { RadarShowcaseSection } from './components/RadarShowcaseSection';
import {
  ContactModal,
  DirectoryModal,
  VenueDetailModal,
} from './components/DirectoryModal';
import {
  DirectoryCategory,
  FEATURE_MEDIA,
  HERO_IMAGES,
  PORTAL_CATEGORIES,
  VENUE_LISTINGS,
  VenueListing,
} from './data/bahrainDirectory';

export default function App() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [headerSearch, setHeaderSearch] = useState('');
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [directoryCategory, setDirectoryCategory] = useState<DirectoryCategory>('All');
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [selectedVenue, setSelectedVenue] = useState<VenueListing | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [salonsTab, setSalonsTab] = useState<'Featured' | DirectoryCategory>('Featured');
  const [clinicsTab, setClinicsTab] = useState<'Featured' | DirectoryCategory>('Featured');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [openFooterSections, setOpenFooterSections] = useState<Record<string, boolean>>({});

  const toggleFooterSection = (id: string) => {
    setOpenFooterSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const faqItems = [
    {
      question: 'Is Click Bahrain free to use?',
      answer:
        'Yes. Browsing, searching by category or Bahrain location, and viewing salon, spa, and clinic contact details is completely free with no account required.',
    },
    {
      question: 'Which areas in Bahrain are covered?',
      answer:
        'Our guide covers Manama, Seef District, Juffair, Adliya, Hoora, Janabiya, Salmabad, Saar, Arad, Isa Town, Zinj, Gudaibiya, Hamad Town, and Budaiya.',
    },
    {
      question: 'How do I book an appointment?',
      answer:
        'Click any salon, spa, or clinic card to view direct phone numbers, operating hours, and official websites so you can confirm your visit directly with the venue.',
    },
    {
      question: 'How can a business be added or updated?',
      answer:
        'Salon owners, spa managers, dermatology clinics, and beauty retailers can submit new details or updated timings anytime via our Contact Us form.',
    },
  ];

  const salonsTabItems: { id: 'Featured' | DirectoryCategory; label: string }[] = [
    { id: 'Featured', label: 'All Salons & Spas' },
    { id: 'Ladies Salon', label: 'Ladies Salon' },
    { id: 'Spas', label: 'Spas' },
    { id: 'Hair Removal', label: 'Hair Removal' },
    { id: 'Wedding Specialists', label: 'Wedding Specialists' },
  ];

  const clinicsTabItems: { id: 'Featured' | DirectoryCategory; label: string }[] = [
    { id: 'Featured', label: 'All Clinics & Stores' },
    { id: 'Dermatologists', label: 'Dermatologists' },
    { id: 'Cosmetic Surgery', label: 'Cosmetic Surgery' },
    { id: 'Mens Salon', label: 'Mens Salon' },
    { id: 'Beauty Stores', label: 'Beauty Stores' },
    { id: 'Accessories Stores', label: 'Accessories Stores' },
  ];

  const salonsSpasRow =
    salonsTab === 'Featured'
      ? VENUE_LISTINGS.filter((v) => v.featuredRow === 'salons_spas')
      : VENUE_LISTINGS.filter((v) => v.categories.includes(salonsTab as Exclude<DirectoryCategory, 'All'>)).slice(0, 5);

  const clinicsStoresRow =
    clinicsTab === 'Featured'
      ? VENUE_LISTINGS.filter((v) => v.featuredRow === 'clinics_stores')
      : VENUE_LISTINGS.filter((v) => v.categories.includes(clinicsTab as Exclude<DirectoryCategory, 'All'>)).slice(0, 5);

  const openDirectory = (cat: DirectoryCategory = 'All', query = '') => {
    setDirectoryCategory(cat);
    setDirectoryQuery(query);
    setDirectoryOpen(true);
    setMobileMenuOpen(false);
  };

  const handleHeaderSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openDirectory('All', headerSearch);
  };

  const activeHero = HERO_IMAGES[heroIndex] || HERO_IMAGES[0];

  const renderVenueCard = (venue: VenueListing, index: number, figStart: number) => (
    <article
      key={venue.id}
      onClick={() => setSelectedVenue(venue)}
      className="group cursor-pointer flex flex-col"
    >
      <div className="aspect-[3/4] w-full overflow-hidden bg-zinc-100 border border-zinc-200 relative">
        {venue.image ? (
          <>
            <img
              src={venue.image}
              alt={venue.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {venue.logoUrl && (
              <div className="absolute bottom-2 left-2 sm:bottom-2.5 sm:left-2.5 bg-white/95 border border-zinc-200 px-1.5 py-0.5 sm:px-2 sm:py-1 shadow-xs max-w-[90px] sm:max-w-[115px]">
                <img
                  src={venue.logoUrl}
                  alt={`${venue.name} logo`}
                  referrerPolicy="no-referrer"
                  className="h-5 sm:h-6 w-auto object-contain"
                />
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]">
            <EditorialPlate
              logoUrl={venue.logoUrl}
              title={venue.name}
              district={venue.district}
              contact={venue.contact}
            />
          </div>
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.08em] uppercase text-zinc-500">
        <span>{venue.figLabel || `FIG. ${String(figStart + index).padStart(2, '0')}`}</span>
        <span>{venue.rankLabel || `#${index + 1}`}</span>
      </div>

      <h3 className="font-archivo font-extrabold uppercase text-[14px] leading-[1.2] tracking-[-0.01em] text-zinc-900 mt-1.5 group-hover:text-[#D32222] transition-colors">
        {venue.name}
      </h3>

      <p className="text-[12px] text-zinc-600 mt-1 truncate">{venue.district}</p>
      <p className="text-[11px] text-zinc-500 mt-0.5 truncate tabular-nums">{venue.contact}</p>

      <div className="mt-2.5">
        <span className="inline-block border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-zinc-600">
          {venue.badgeText}
        </span>
      </div>
    </article>
  );

  return (
    <div className="min-h-screen bg-white text-[#141414] flex flex-col overflow-x-hidden">
      {/* TOP BAR — Clean white header matching reference + full 12-item navigation strip */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-5 lg:px-8 py-2.5 sm:py-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
          {/* Left: Mobile search button & Desktop/tablet search bar */}
          <div className="flex items-center justify-start min-w-0">
            <button
              type="button"
              onClick={() => openDirectory('All')}
              aria-label="Open directory search"
              className="sm:hidden p-2 border border-zinc-200 text-zinc-700 hover:border-[#D32222] hover:text-[#D32222] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <form
              onSubmit={handleHeaderSearchSubmit}
              className="hidden sm:flex items-center bg-zinc-50 border border-zinc-200 px-2.5 py-1.5 w-44 md:w-56 lg:w-64 focus-within:border-[#6E008E] transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0 mr-2" />
              <input
                type="text"
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                placeholder="Search salons, spas..."
                aria-label="Search Click Bahrain directory"
                className="w-full bg-transparent text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none"
              />
            </form>
          </div>

          {/* Center: Stacked emblem on top + Click Bahrain directly underneath */}
          <div className="flex justify-center">
            <a
              href="#top"
              className="shrink-0 focus:outline-none"
              aria-label="Click Bahrain Home"
            >
              <ClickBahrainLogo variant="dark" layout="stacked" />
            </a>
          </div>

          {/* Right: Action buttons & mobile menu toggle */}
          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openDirectory('All')}
              className="hidden md:inline-flex items-center px-4 py-2 text-[11px] font-medium border border-zinc-300 text-zinc-800 hover:border-[#D32222] hover:text-[#D32222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Quick Search
            </button>
            <button
              type="button"
              onClick={() => openDirectory('All')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-[11px] font-semibold bg-[#D32222] hover:bg-[#b31b1b] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Salons →
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 border border-zinc-200 text-zinc-700 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Complete 12-Item Desktop Navigation Bar (matching all 12 screenshot menu items) */}
        <nav
          aria-label="Main categories"
          className="hidden lg:block border-t border-zinc-100 bg-white"
        >
          <div className="max-w-[1280px] mx-auto px-5 lg:px-8 h-9 flex items-center justify-between gap-2 text-[11px] font-medium tracking-[0.02em] text-zinc-700">
            {PORTAL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => openDirectory(cat.id)}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
                  cat.id === 'All'
                    ? 'text-[#D32222] hover:text-[#b31b1b] font-semibold'
                    : 'hover:text-[#6E008E]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hover:text-[#6E008E] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
            >
              Contact Us
            </button>
          </div>
        </nav>

        {/* Mobile Drawer with all 12 menu items */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-zinc-200 bg-white px-5 py-4 space-y-2 max-h-[75vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => openDirectory('All')}
              className="w-full mb-2 bg-[#D32222] hover:bg-[#b31b1b] text-white py-2.5 px-4 text-xs font-semibold text-center cursor-pointer transition-colors"
            >
              Explore All 72+ Salons &amp; Spas →
            </button>
            {PORTAL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => openDirectory(cat.id)}
                className={`w-full py-1.5 text-left text-sm flex items-center justify-between cursor-pointer transition-colors ${
                  cat.id === 'All'
                    ? 'text-[#D32222] hover:text-[#b31b1b] font-semibold'
                    : 'text-zinc-800 hover:text-[#6E008E]'
                }`}
              >
                <span>{cat.label}</span>
                <span className="font-mono text-xs text-zinc-400 tabular-nums">
                  {cat.legacyCount}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setContactOpen(true);
              }}
              className="w-full py-1.5 text-left text-sm text-zinc-800 hover:text-[#6E008E] transition-colors cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* SECTION 1: HERO (White background, exact heading & subheading requested) */}
        <section className="bg-white pt-8 pb-10 sm:pt-14 sm:pb-12">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10">
            <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-14 items-start">
              {/* Left Column */}
              <div className="pt-1 sm:pt-2">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#CC007A]">
                  ▸▸▸ BAHRAIN&apos;S FIRST HAIR, BEAUTY &amp; SPA PORTAL
                </p>

                <h1 className="font-serif font-medium uppercase text-[#141414] leading-[0.98] tracking-[-0.02em] text-[clamp(2.75rem,11vw,5.6rem)] mt-4 sm:mt-5">
                  BAHRAIN
                  <br />
                  SALONS
                </h1>

                <p className="font-serif text-[17px] sm:text-[21px] leading-[1.48] text-zinc-600 max-w-[490px] mt-5 sm:mt-6">
                  This bahrain beauty guide will help you choose a salon for all your beauty needs, you can search for a salon by name or location and will list you all the details of a particular salon.
                </p>

                <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                  <button
                    type="button"
                    onClick={() => openDirectory('All')}
                    className="bg-[#D32222] hover:bg-[#b31b1b] text-white px-6 py-3.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Search all 72+ venues →
                  </button>
                  <button
                    type="button"
                    onClick={() => openDirectory('Ladies Salon')}
                    className="text-xs sm:text-sm text-[#6E008E] hover:text-[#D32222] inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Or filter by district →
                  </button>
                </div>

                {/* 3-Item Bottom Strip matching reference */}
                <div className="mt-10 sm:mt-12 pt-5 border-t border-zinc-200 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
                  <div>
                    <div className="font-mono text-[11px] text-zinc-400 tabular-nums">01</div>
                    <div className="text-xs sm:text-sm text-zinc-800 mt-1">salons &amp; spas</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-zinc-400 tabular-nums">02</div>
                    <div className="text-xs sm:text-sm text-zinc-800 mt-1">clinics &amp; derma</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-zinc-400 tabular-nums">03</div>
                    <div className="text-xs sm:text-sm text-zinc-800 mt-1">beauty stores</div>
                  </div>
                </div>
              </div>

              {/* Right Column: Tall 3:4 Portrait Visual */}
              <div className="lg:pl-4">
                <div className="relative aspect-[3/4] w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0 bg-zinc-100 overflow-hidden border border-zinc-200">
                  <img
                    src={activeHero.src}
                    alt={activeHero.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5 bg-black/40 px-2 py-1">
                    {HERO_IMAGES.map((item, idx) => (
                      <button
                        key={item.captionLeft}
                        type="button"
                        onClick={() => setHeroIndex(idx)}
                        aria-label={`View editorial frame ${idx + 1}`}
                        className={`w-1.5 h-1.5 rounded-full transition-colors cursor-pointer ${
                          idx === heroIndex ? 'bg-white' : 'bg-white/45 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="max-w-[440px] mx-auto lg:ml-auto lg:mr-0 mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-500">
                  <span>{activeHero.captionLeft}</span>
                  <span>{activeHero.captionRight}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: THE PROOF / REAL NUMBERS (White background) */}
        <section className="bg-white border-t border-zinc-200 py-10 sm:py-12">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-500">
              THE PORTAL &nbsp;/&nbsp; REAL NUMBERS
            </p>
            <h2 className="font-serif text-2xl sm:text-[36px] leading-[1.2] tracking-[-0.01em] text-zinc-900 mt-2.5">
              Real Bahrain venues, real details.
            </h2>

            <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-start gap-8 sm:gap-20">
              <div>
                <div className="font-archivo font-extrabold text-5xl sm:text-[56px] leading-none tracking-[-0.03em] text-zinc-900 tabular-nums">
                  72+
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-500 mt-2.5">
                  SALONS, SPAS &amp; STORES LISTED
                </div>
              </div>

              <div>
                <div className="font-archivo font-extrabold text-5xl sm:text-[56px] leading-none tracking-[-0.03em] text-zinc-900 tabular-nums">
                  12+
                </div>
                <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-500 mt-2.5">
                  DISTRICTS &amp; CATEGORIES COVERED
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: COLORED FEATURE BAND (Button Crimson Red #D32222) */}
        <section className="bg-[#D32222] text-white py-14 sm:py-24 overflow-hidden">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10">
            <div className="grid lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-12 items-start">
              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/75">
                  THE GUIDE &nbsp;/&nbsp; 01
                </p>

                <ul className="mt-5 sm:mt-6 space-y-2.5 font-serif text-lg sm:text-[20px] leading-[1.45] text-white/95">
                  <li>· ladies &amp; mens salons</li>
                  <li>· day spas &amp; Moroccan baths</li>
                  <li>· dermatologists &amp; cosmetic surgery</li>
                  <li>· beauty &amp; accessories stores</li>
                </ul>

                <button
                  type="button"
                  onClick={() => openDirectory('All')}
                  className="mt-7 sm:mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  ▸▸▸ EXPLORE CATEGORIES →
                </button>
              </div>

              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#b31b1b] border border-white/20">
                  <img
                    src={FEATURE_MEDIA.consultationLounge}
                    alt="Woman enjoying a relaxing spa massage treatment in a Bahrain wellness lounge"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-3 font-mono text-[10px] tracking-[0.14em] uppercase text-white/65">
                  FIG. 02 · BAHRAIN SPA &amp; WELLNESS
                </p>
              </div>
            </div>

            {/* Giant Edge-to-Edge Wordmark matching "MATCH." */}
            <div className="my-10 sm:my-20">
              <div className="font-display uppercase text-white leading-[0.86] tracking-[-0.04em] text-[clamp(3.6rem,17vw,14rem)] select-none">
                BEAUTY.
              </div>
            </div>

            <div className="grid lg:grid-cols-[0.88fr_1.12fr] gap-10 lg:gap-12 items-center">
              <div>
                <div className="aspect-square w-full max-w-[360px] mx-auto lg:mx-0 overflow-hidden bg-[#b31b1b] border border-white/20">
                  <img
                    src={FEATURE_MEDIA.ceramicRitual}
                    alt="Woman applying botanical skincare serum at a Bahrain spa vanity"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/75">
                  CLICKBAHRAIN.COM &nbsp;/&nbsp; 02
                </p>

                <p className="font-serif text-xl sm:text-[25px] leading-[1.42] text-white/95 mt-4 max-w-xl">
                  Every listing in this Bahrain beauty guide includes neighborhood location, operating timings, contact numbers, official websites, and a complete breakdown of salon, spa, clinic, or store services.
                </p>

                <button
                  type="button"
                  onClick={() => openDirectory('Spas')}
                  className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  ▸▸▸ BROWSE VERIFIED LISTINGS →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 & 5: THE LINEUP — 5+5 SHOWCASE GRIDS WITH REAL LEGACY LOGOS (White background) */}
        <section className="bg-white py-14 sm:py-20">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10 space-y-14 sm:space-y-20">
            {/* Row 1 */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-500">
                THE LINEUP &nbsp;/&nbsp; SALONS &amp; SPAS
              </p>
              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-3 sm:gap-4">
                <h2 className="font-serif text-2xl sm:text-[36px] leading-[1.2] tracking-[-0.01em] text-zinc-900">
                  Top ladies salons &amp; spas.
                </h2>
                <button
                  type="button"
                  onClick={() => openDirectory(salonsTab === 'Featured' ? 'Ladies Salon' : salonsTab)}
                  className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D32222] hover:text-[#6E008E] border-b border-zinc-300 pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  SEE ALL {salonsTab === 'Featured' ? 'SALONS & SPAS' : salonsTab.toUpperCase()} →
                </button>
              </div>

              {/* Tabs directly below the heading */}
              <div
                role="tablist"
                aria-label="Salons and spas categories"
                className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 pb-4 border-b border-zinc-200"
              >
                {salonsTabItems.map((tab) => {
                  const isActive = salonsTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSalonsTab(tab.id)}
                      className={`px-3.5 sm:px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#D32222] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 sm:mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
                {salonsSpasRow.map((venue, idx) => renderVenueCard(venue, idx, 3))}
              </div>
            </div>

            {/* Row 2 */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-500">
                THE LINEUP &nbsp;/&nbsp; CLINICS, MENS &amp; STORES
              </p>
              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-3 sm:gap-4">
                <h2 className="font-serif text-2xl sm:text-[36px] leading-[1.2] tracking-[-0.01em] text-zinc-900">
                  Top clinics, mens &amp; stores.
                </h2>
                <button
                  type="button"
                  onClick={() => openDirectory(clinicsTab === 'Featured' ? 'Beauty Stores' : clinicsTab)}
                  className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D32222] hover:text-[#6E008E] border-b border-zinc-300 pb-0.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  SEE ALL {clinicsTab === 'Featured' ? 'CLINICS & STORES' : clinicsTab.toUpperCase()} →
                </button>
              </div>

              {/* Tabs directly below the heading */}
              <div
                role="tablist"
                aria-label="Clinics, mens and stores categories"
                className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 pb-4 border-b border-zinc-200"
              >
                {clinicsTabItems.map((tab) => {
                  const isActive = clinicsTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setClinicsTab(tab.id)}
                      className={`px-3.5 sm:px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#D32222] text-white'
                          : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 hover:text-zinc-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 sm:mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
                {clinicsStoresRow.map((venue, idx) => renderVenueCard(venue, idx, 8))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: COLORED INTERACTIVE SPOTLIGHT & RADAR */}
        <RadarShowcaseSection onSelectCategory={(cat) => openDirectory(cat)} />

        {/* SECTION 7: BAHRAIN DISTRICTS DIRECTORY GUIDE (White background) */}
        <section id="districts" className="bg-white pt-14 pb-10 sm:pt-20 sm:pb-12">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-500">
              BY LOCATION &nbsp;/&nbsp; BAHRAIN
            </p>
            <h2 className="font-serif text-2xl sm:text-[38px] leading-[1.2] tracking-[-0.01em] text-zinc-900 mt-3 max-w-md">
              Browse salons &amp; spas by district.
            </h2>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
              <div
                onClick={() => openDirectory('All', 'Manama')}
                className="group cursor-pointer"
              >
                <div className="font-archivo font-extrabold text-4xl text-zinc-900 group-hover:text-[#D32222] transition-colors tabular-nums">
                  01
                </div>
                <h3 className="font-serif text-lg text-zinc-900 mt-3 group-hover:text-[#6E008E] transition-colors">
                  Manama &amp; Seef District
                </h3>
                <p className="text-xs leading-[1.65] text-zinc-600 mt-2">
                  Elie &amp; Jean, Cartel Mens Salon, Palms Barber Shop, American Mission Hospital, Faces, MAC, Pixi, Accessorize, and Swarovski.
                </p>
              </div>

              <div
                onClick={() => openDirectory('All', 'Juffair')}
                className="group cursor-pointer"
              >
                <div className="font-archivo font-extrabold text-4xl text-zinc-900 group-hover:text-[#D32222] transition-colors tabular-nums">
                  02
                </div>
                <h3 className="font-serif text-lg text-zinc-900 mt-3 group-hover:text-[#6E008E] transition-colors">
                  Juffair &amp; Adliya
                </h3>
                <p className="text-xs leading-[1.65] text-zinc-600 mt-2">
                  Bellacura Lounge, Blast Men Spa, Bahrain Specialist Hospital, Dessange Paris, Profile Salon, Lei Garden Skin Care, and Beauty &amp; Nails.
                </p>
              </div>

              <div
                onClick={() => openDirectory('All', 'Hoora')}
                className="group cursor-pointer"
              >
                <div className="font-archivo font-extrabold text-4xl text-zinc-900 group-hover:text-[#D32222] transition-colors tabular-nums">
                  03
                </div>
                <h3 className="font-serif text-lg text-zinc-900 mt-3 group-hover:text-[#6E008E] transition-colors">
                  Hoora, Zinj &amp; Exhibition
                </h3>
                <p className="text-xs leading-[1.65] text-zinc-600 mt-2">
                  La Fontaine Spa, Al Hoor Salon, UPS Hospital, Farrell International German Skin Care, Green Bar, Fudge, and Elie &amp; Jean Supplies.
                </p>
              </div>

              <div
                onClick={() => openDirectory('All', 'Janabiya')}
                className="group cursor-pointer"
              >
                <div className="font-archivo font-extrabold text-4xl text-zinc-900 group-hover:text-[#D32222] transition-colors tabular-nums">
                  04
                </div>
                <h3 className="font-serif text-lg text-zinc-900 mt-3 group-hover:text-[#6E008E] transition-colors">
                  Janabiya, Saar &amp; Arad
                </h3>
                <p className="text-xs leading-[1.65] text-zinc-600 mt-2">
                  Allure Salon, Ghusoon Spa &amp; Salon, Body Line, Al Rafaheya Saloon, Lavanda Spa in Isa Town, and Health House in Budaiya.
                </p>
              </div>
            </div>

            <div className="mt-8 sm:mt-10">
              <button
                type="button"
                onClick={() => openDirectory('All')}
                className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D32222] hover:text-[#6E008E] border-b border-zinc-300 pb-0.5 transition-colors cursor-pointer"
              >
                SEARCH ALL BAHRAIN DISTRICTS →
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 8: FAQ SECTION (Heading, subtitle, button & links on left; FAQ accordion on right) */}
        <section className="bg-white border-t border-zinc-200 pt-10 pb-14 sm:pt-12 sm:pb-20">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10">
            <div className="grid lg:grid-cols-[0.36fr_0.64fr] gap-8 lg:gap-16 items-start">
              {/* Left Column: Kicker, Heading, Subtitle, Action Button & Related Link */}
              <div className="pt-1">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-500">
                  QUESTIONS &nbsp;/&nbsp; FAQ
                </p>
                <h2 className="font-serif text-3xl sm:text-[38px] leading-[1.2] tracking-[-0.01em] text-zinc-900 mt-2.5">
                  Good to know.
                </h2>
                <p className="text-xs sm:text-[13px] leading-[1.65] text-zinc-600 mt-3 max-w-[300px]">
                  Questions, feedback, or help listing your Bahrain salon or spa — we&apos;d love to hear from you.
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="bg-[#D32222] hover:bg-[#b31b1b] text-white px-6 py-3.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Contact Click Bahrain →
                  </button>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => openDirectory('All')}
                    className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#D32222] hover:text-[#6E008E] border-b border-zinc-300 pb-0.5 transition-colors cursor-pointer"
                  >
                    ALL LISTINGS →
                  </button>
                </div>
              </div>

              {/* Right Column: Accordion Questions */}
              <div>
                <div className="border-t border-zinc-200">
                  {faqItems.map((item, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={item.question} className="border-b border-zinc-200">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <span className="font-serif text-[18px] text-zinc-900 group-hover:text-[#D32222] transition-colors">
                            {item.question}
                          </span>
                          <span className="text-zinc-500 shrink-0">
                            {isOpen ? (
                              <Minus className="w-4 h-4 stroke-[1.75]" />
                            ) : (
                              <Plus className="w-4 h-4 stroke-[1.75]" />
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="pb-5 pr-8">
                            <p className="text-xs sm:text-[13px] leading-[1.65] text-zinc-600">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9: COLORED CLOSING CTA BAND (Crimson Red #D32222) */}
        <section className="bg-[#D32222] text-white py-16 sm:py-28 text-center">
          <div className="max-w-[900px] mx-auto px-5 sm:px-6">
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/75">
              ▸▸▸ READY WHEN YOU ARE
            </p>
            <h2 className="font-display uppercase text-white leading-[0.88] tracking-[-0.03em] text-[clamp(3.25rem,14vw,9rem)] mt-4">
              EXPLORE.
            </h2>
            <p className="font-serif text-lg sm:text-[21px] leading-[1.45] text-white/90 max-w-md mx-auto mt-6">
              72+ verified salons, spas, clinics, and beauty stores across Bahrain in one clean guide.
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => openDirectory('All')}
                className="bg-white hover:bg-zinc-100 text-[#D32222] px-7 py-3.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                Open Quick Search →
              </button>
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.16em] uppercase text-white/65">
              FREE · NO ACCOUNT · BAHRAIN
            </p>
          </div>
        </section>
      </main>

      {/* SECTION 10: BLACK FOOTER (matching reference 4-column footer) */}
      <footer className="bg-black text-white border-t border-white/15">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-6 lg:px-10 pt-12 pb-8 sm:pt-14 sm:pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 sm:pb-10 border-b border-white/15">
            <ClickBahrainLogo variant="white" size="lg" layout="horizontal" />
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/65">
              EDITION &nbsp;/&nbsp; 01 · 2026
            </span>
          </div>

          {(() => {
            const footerSections = [
              {
                id: 'about',
                title: 'ABOUT',
                content: (
                  <p className="text-xs leading-relaxed text-white/85">
                    Clickbahrain.com — Bahrain&apos;s dedicated Hair, Beauty, Spa &amp; Wellness Portal connecting residents and visitors with trusted salons, day spas, dermatology clinics, and beauty stores across the Kingdom.
                  </p>
                ),
              },
              {
                id: 'explore',
                title: 'EXPLORE',
                content: (
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-1.5 text-xs text-white/85">
                    {PORTAL_CATEGORIES.map((cat) => (
                      <li key={cat.id}>
                        <button
                          type="button"
                          onClick={() => openDirectory(cat.id)}
                          className="hover:text-[#FBCFE8] transition-colors cursor-pointer text-left"
                        >
                          {cat.label}
                        </button>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={() => setContactOpen(true)}
                        className="hover:text-[#FBCFE8] transition-colors cursor-pointer text-left"
                      >
                        Contact Us
                      </button>
                    </li>
                  </ul>
                ),
              },
              {
                id: 'disclaimer',
                title: 'DISCLAIMER',
                content: (
                  <p className="text-xs leading-relaxed text-white/85">
                    Operating hours and service menus are subject to seasonal changes. Please contact each salon, spa, or dermatology clinic directly to confirm availability and appointments.
                  </p>
                ),
              },
              {
                id: 'support',
                title: 'DIRECTORY SUPPORT',
                content: (
                  <>
                    <p className="text-xs leading-relaxed text-white/85">
                      Want to add your Bahrain salon, spa, or beauty store, or update an existing listing? Reach out to our editorial team directly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactOpen(true)}
                      className="mt-4 inline-block font-mono text-[10px] tracking-[0.14em] uppercase text-white border-b border-white/45 pb-0.5 hover:border-white transition-colors cursor-pointer"
                    >
                      CONTACT US →
                    </button>
                  </>
                ),
              },
            ];

            return (
              <>
                {/* Mobile Expandable Footer Sections */}
                <div className="sm:hidden divide-y divide-white/15 border-b border-white/15">
                  {footerSections.map((section) => {
                    const isOpen = !!openFooterSections[section.id];
                    return (
                      <div key={section.id}>
                        <button
                          type="button"
                          onClick={() => toggleFooterSection(section.id)}
                          aria-expanded={isOpen}
                          className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/75 group-hover:text-white transition-colors">
                            {section.title}
                          </span>
                          <span className="text-white/75 group-hover:text-white transition-colors shrink-0">
                            {isOpen ? (
                              <Minus className="w-4 h-4 stroke-[1.75]" />
                            ) : (
                              <Plus className="w-4 h-4 stroke-[1.75]" />
                            )}
                          </span>
                        </button>
                        {isOpen && <div className="pb-5">{section.content}</div>}
                      </div>
                    );
                  })}
                </div>

                {/* Tablet & Desktop 4-Column Footer */}
                <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 border-b border-white/15">
                  {footerSections.map((section) => (
                    <div key={section.id}>
                      <h4 className="font-mono text-[10px] tracking-[0.16em] uppercase text-white/65 mb-3">
                        {section.title}
                      </h4>
                      {section.content}
                    </div>
                  ))}
                </div>
              </>
            );
          })()}

          <div className="pt-6 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4 font-mono text-[10px] tracking-[0.14em] uppercase text-white/60">
            <span>© 2026 CLICKBAHRAIN.COM</span>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => openDirectory('All')}
                className="hover:text-white cursor-pointer"
              >
                DIRECTORY
              </button>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="hover:text-white cursor-pointer"
              >
                LIST BUSINESS
              </button>
            </div>
            <span>BAHRAIN HAIR, BEAUTY &amp; SPA PORTAL</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <DirectoryModal
        isOpen={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        initialCategory={directoryCategory}
        initialQuery={directoryQuery}
        onSelectVenue={(venue) => setSelectedVenue(venue)}
      />

      <VenueDetailModal
        venue={selectedVenue}
        onClose={() => setSelectedVenue(null)}
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
