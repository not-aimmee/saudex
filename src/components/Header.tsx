import { useRef,useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEXT } from '../constants';
import { useNavigate, useLocation } from "react-router-dom";


export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navbarServicesOpen, setNavbarServicesOpen] = useState(false);
  const [drawerServicesOpen, setDrawerServicesOpen] = useState(false);
  const [navbarIndustriesOpen, setNavbarIndustriesOpen] = useState(false);
  const [drawerIndustriesOpen, setDrawerIndustriesOpen] = useState(false);
  const [navbarAboutOpen, setNavbarAboutOpen] = useState(false);
  const [drawerAboutOpen, setDrawerAboutOpen] = useState(false);
   const [navbarResourcesOpen, setNavbarResourcesOpen] = useState(false);
  const [drawerResourcesOpen, setDrawerResourcesOpen] = useState(false);
  const [drawerToolsOpen, setDrawerToolsOpen] = useState(false);
  const [navbarToolsOpen, setNavbarToolsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
const location = useLocation();

// Pages where the transparent header should have BLACK text.
// Exact matches only, so the glossary index gets it but term pages
// (e.g. /glossary/free-on-board-fob) keep the normal header.
const darkTextPages: string[] = [];
const normalizedPath = location.pathname.replace(/\/+$/, "") || "/";
const isDarkTextPage = darkTextPages.includes(normalizedPath);
// Black text only on those pages, and only while the header is transparent
const useBlackText = isDarkTextPage && !isScrolled;

const navText = useBlackText
  ? "text-[#02090f] hover:text-[#468189]"
  : "text-[#FFFFFF] hover:text-[#bbd6d1]";
const goHome = () => {
  if (location.pathname === "/") {
    scrollToSection('home'); // already home, just scroll
  } else {
    navigate('/');
    window.requestAnimationFrame(() => {
      window.setTimeout(() => scrollToSection('home'), 100);
    });
  }
};

useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (
      menuRef.current &&
      !menuRef.current.contains(event.target as Node)
    ) {
      setIsMenuOpen(false);
    }
  };

  if (isMenuOpen) {
    document.addEventListener("mousedown", handleClickOutside);
  }

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, [isMenuOpen]);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
      setNavbarServicesOpen(false);
      setNavbarIndustriesOpen(false);
      setNavbarAboutOpen(false);
      setNavbarResourcesOpen(false);
      setDrawerServicesOpen(false);
      setDrawerIndustriesOpen(false);
      setDrawerAboutOpen(false);
      setDrawerResourcesOpen(false);
      setDrawerToolsOpen(false);
    }
  };


  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${isScrolled ? 'bg-[#031926]/80 backdrop-blur-md' : 'bg-transparent'}
    `}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            
<img
  src={useBlackText ? "/saudex-logo-light.svg" : "/saudex-logo.svg"}
  onClick={goHome}
  alt="Saudex Global"
  className="h-10 w-[155px] shrink-0 cursor-pointer sm:w-[175px] lg:h-12 lg:w-[185px]"
  draggable={false}
/> </div>

          {/* Desktop Navigation */}
          <nav className="hidden flex-1 items-center justify-end gap-8 mr-6 lg:flex">
            <Link
              to="/"
              className={`px-2.5 py-3 ${navText} font-generalsans font-regular text-sm tracking-wide transition-colors flex items-center gap-1 xl:text-base`}
            >
              {TEXT.nav.home}
            </Link>
            
            {/* About Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setNavbarAboutOpen(true)}
                onMouseLeave={() => setNavbarAboutOpen(false)}
                onClick={() => scrollToSection('about')}
                className={`px-2.5 py-3 ${navText} font-generalsans font-regular text-sm tracking-wide transition-colors flex items-center gap-1 xl:text-base`}
              >
                {TEXT.nav.about}
              </button>
              {navbarAboutOpen && (
                <div
                  onMouseEnter={() => setNavbarAboutOpen(true)}
                  onMouseLeave={() => setNavbarAboutOpen(false)}
                  className="absolute left-0 mt-0 w-64 bg-white rounded-md shadow-lg py-2 border border-gray-100"
                >
                  <Link
                    to="/about-us/"
                    onClick={() => setNavbarAboutOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.nav.aboutUs}
                  </Link>
                  <Link
                    to="/careers/"
                    onClick={() => setNavbarAboutOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.nav.careers}
                  </Link>
                  <Link
                    to="/be-our-partner/"
                    onClick={() => setNavbarAboutOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Be Our Partner
                  </Link>

                </div>
              )}
            </div>
             


            {/* Solutions Dropdown */}
            <div className="relative">
             <button
                onMouseEnter={() => setNavbarServicesOpen(true)}
                onMouseLeave={() => setNavbarServicesOpen(false)}
                onClick={() => scrollToSection('services')}
                className={`px-2.5 py-3 ${navText} font-generalsans font-regular text-sm tracking-wide transition-colors flex items-center gap-1 xl:text-base`}
              >
                {TEXT.nav.services}
              </button>
              {navbarServicesOpen && (
                <div
                  onMouseEnter={() => setNavbarServicesOpen(true)}
                  onMouseLeave={() => setNavbarServicesOpen(false)}
                  className="absolute left-0 mt-0 w-64 bg-white rounded-md shadow-lg py-2 border border-gray-100"
                >
                   <Link
                    to="/industries/cold-chain/"
                    onClick={() => setNavbarIndustriesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.industriesDropdown.coldchain}
                  </Link>
                  <Link
                    to="/services/warehousing/"
                    onClick={() => setNavbarServicesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.servicesDropdown.contractWarehousing}
                  </Link>
                  <Link
                    to="/services/impo-expo/"
                    onClick={() => setNavbarServicesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.servicesDropdown.impoexpo}
                  </Link>
                  <Link
                    to="/services/fmcg/"
                    onClick={() => setNavbarServicesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.servicesDropdown.fmcgb}
                  </Link>
                  <Link
                    to="/services/freight/"
                    onClick={() => setNavbarServicesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.servicesDropdown.frieghtforwarding}
                  </Link>
                  <Link
                    to="/services/supply-chain/"
                    onClick={() => setNavbarServicesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.servicesDropdown.scc}
                  </Link>
                  <Link
                    to="/services/distribution/"
                    onClick={() => setNavbarServicesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.servicesDropdown.distribution}
                  </Link>
                  <Link
                    to="/services/customs/"
                    onClick={() => setNavbarServicesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.servicesDropdown.customs}
                  </Link>
                </div>
              )}
            </div>

            {/* Industries Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setNavbarIndustriesOpen(true)}
                onMouseLeave={() => setNavbarIndustriesOpen(false)}
                onClick={() => scrollToSection('industries')}
                className={`px-2.5 py-3 ${navText} font-generalsans font-regular text-sm tracking-wide transition-colors flex items-center gap-1 xl:text-base`}
              >
                {TEXT.nav.industries}
                </button>
              {navbarIndustriesOpen && (
                <div
                  onMouseEnter={() => setNavbarIndustriesOpen(true)}
                  onMouseLeave={() => setNavbarIndustriesOpen(false)}
                  className="absolute left-0 mt-0 w-64 bg-white rounded-md shadow-lg py-2 border border-gray-100"
                >
                 
                  <Link
                    to="/industries/fmcg-industry/"
                    onClick={() => setNavbarIndustriesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.industriesDropdown.fmcg}
                  </Link>
                   <Link
                    to="/industries/horeca/"
                    onClick={() => setNavbarIndustriesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.industriesDropdown.horeca}
                  </Link>
                   <Link
                    to="/industries/plywood/"
                    onClick={() => setNavbarIndustriesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Plywood
                  </Link>
                   <Link
                    to="/industries/e-commerce/"
                    onClick={() => setNavbarIndustriesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.industriesDropdown.ecommerce}
                  </Link>
                   <Link
                    to="/industries/heavy-machinery/"
                    onClick={() => setNavbarIndustriesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Heavy Machinery
                  </Link>
                  <Link
                    to="/industries/food-beverages/"
                    onClick={() => setNavbarIndustriesOpen(false)}
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.industriesDropdown.foodnbeverages}
                  </Link>
                  
                  <Link
                    to="/industries/retail/"
                    onClick={() => setNavbarIndustriesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    {TEXT.industriesDropdown.retail}
                  </Link>
                 
                   <Link
                    to="/industries/agriculture/"
                    onClick={() => setNavbarIndustriesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Agri-Commodities & Palm Oil
                  </Link>
                </div>
              )}
            </div>

           

            {/*Tools  Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setNavbarToolsOpen(true)}
                onMouseLeave={() => setNavbarToolsOpen(false)}
                onClick={() => scrollToSection('tools')}
                className={`px-2.5 py-3 ${navText} font-generalsans font-regular text-sm tracking-wide transition-colors flex items-center gap-1 xl:text-base`}
              >
                Tools
              </button>
              {navbarToolsOpen && (
                <div
                  onMouseEnter={() => setNavbarToolsOpen(true)}
                  onMouseLeave={() => setNavbarToolsOpen(false)}
                  className="absolute left-0 mt-0 w-64 bg-white rounded-md shadow-lg py-2 border border-gray-100"
                >
                  <Link
                    to="/tools/airport-codes/"
                    onClick={() => setNavbarToolsOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Airport Codes (IATA/TCAO)
                  </Link>
                
                   <Link
                    to="/tools/incoterms/"
                    onClick={() => setNavbarToolsOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Incoterms Guide
                  </Link>
                   <Link
                    to="/tools/rate-search/"
                    onClick={() => setNavbarToolsOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Freight Rate Search
                  </Link>
                  <Link
                    to="/tools/container-load-calculator/"
                    onClick={() => setNavbarToolsOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Container Load Calculator
                  </Link>
                  <Link
                    to="/tools/chargeable-weight-calculator/"
                    onClick={() => setNavbarToolsOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Chargeable Weight Calculator & CBM
                  </Link>
                  
                </div>
              )}
            </div>
            {/* Resources Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setNavbarResourcesOpen(true)}
                onMouseLeave={() => setNavbarResourcesOpen(false)}
                onClick={() => scrollToSection('resources')}
                className={`px-2.5 py-3 ${navText} font-generalsans font-regular text-sm tracking-wide transition-colors flex items-center gap-1 xl:text-base`}
              >
                Resources
              </button>
              {navbarResourcesOpen && (
                <div
                  onMouseEnter={() => setNavbarResourcesOpen(true)}
                  onMouseLeave={() => setNavbarResourcesOpen(false)}
                  className="absolute left-0 mt-0 w-64 bg-white rounded-md shadow-lg py-2 border border-gray-100"
                >
                  <Link
                    to="/shipping-glossary/"
                    onClick={() => setNavbarResourcesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Shipping Glossary
                  </Link>
    
                  <Link
                    to="/resources/hts-code-finder/"
                    onClick={() => setNavbarResourcesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    HTS Code Finder
                  </Link>
                  <Link
                    to="/commodity/"
                    onClick={() => setNavbarResourcesOpen(false) }
                    className="block w-full text-left px-4 py-2.5 font-generalsans font-regular text-sm text-[#031926] hover:bg-gray-50 hover:text-[#468189] transition-colors"
                  >
                    Commodity Shipping Guides
                  </Link>
                </div>
              )}
            </div>
             <Link to="/contact/"
                className={`px-2.5 py-3 ${navText} font-generalsans font-regular text-sm tracking-wide transition-colors flex items-center gap-1 xl:text-base`}>
        {TEXT.nav.contact}
      </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="ml-auto flex items-center lg:hidden">
            <button
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
className={`p-2 ${navText} transition-colors`}            >
              {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <>
           <div
        className="mobile-menu-backdrop fixed inset-0 bg-[#0A2947]/40 z-[9998]"
        onClick={() => setIsMenuOpen(false)}
      />
          <div className="mobile-menu-panel fixed top-24 right-4 z-[9999] sm:right-8">
    <div id="mobile-navigation-menu" ref={menuRef} className="
  w-[calc(100vw-2rem)]
  sm:w-[380px]
  max-h-[80vh]
  overflow-y-auto
  rounded-3xl
  bg-[#02090f]/95
  backdrop-blur-xl
  border border-white/10
  p-8
  shadow-2xl
">
            <div className="flex flex-col gap-6">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans  hover:text-[#d9edf0] transition-colors text-left block">
                {TEXT.nav.home}
              </Link>
              <button
  onClick={() => setDrawerResourcesOpen(prev => !prev)}
  className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left"
>
  Resources
  <ChevronDown className={`w-4 h-4 transition-transform ${drawerResourcesOpen ? "rotate-180" : ""}`} />
</button>
{drawerResourcesOpen && (
  <div className="ml-4 flex flex-col space-y-2">
    <Link to="/shipping-glossary/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
       Shipping Glossary
    </Link>
     
    <Link to="/resources/hts-code-finder/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
       HTS Code Finder
    </Link>
    <Link to="/commodity/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
       Commodity Shipping Guides
    </Link>
  </div>
)}
             <button
                onClick={() => setDrawerServicesOpen(prev => !prev)}
                className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left"
          >
  {TEXT.nav.services}
  <ChevronDown className={`w-4 h-4 transition-transform ${drawerServicesOpen ? "rotate-180" : ""}`} />
</button>
{drawerServicesOpen && (
  <div className="ml-4 flex flex-col space-y-2">
    <button onClick={() => scrollToSection('services')} className="text-[#FFFFFF] font-generalsans text-left">
      Services
    </button>

    <Link to="/services/impo_expo/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.servicesDropdown.impoexpo}
    </Link>
    <Link to="/services/fmcg/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.servicesDropdown.fmcgb}
    </Link>
    <Link to="/services/freight/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.servicesDropdown.frieghtforwarding}
    </Link>
    <Link to="/services/warehousing/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.servicesDropdown.contractWarehousing}
    </Link>
    <Link to="/services/supply-chain/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.servicesDropdown.scc}
    </Link>
     <Link to="/industries/cold-chain/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.industriesDropdown.coldchain}
    </Link>

    <Link to="/services/distribution/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.servicesDropdown.distribution}
    </Link>
    <Link to="/services/customs/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.servicesDropdown.customs}
    </Link>
  </div>
)}

             
              <button
  onClick={() => setDrawerIndustriesOpen(prev => !prev)}
  className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left"
>
  {TEXT.nav.industries}
  <ChevronDown className={`w-4 h-4 transition-transform ${drawerIndustriesOpen ? "rotate-180" : ""}`} />
</button>
{drawerIndustriesOpen && (
  <div className="ml-4 flex flex-col space-y-2">
    <button onClick={() => scrollToSection('industries')} className="text-[#FFFFFF] font-generalsans text-left">
     Industries 
    </button>
     <Link to="/industries/horeca/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.industriesDropdown.horeca}
    </Link>
    <Link to="/industries/fmcg-industry/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.industriesDropdown.fmcg}
    </Link>
    <Link to="/industries/plywood/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      Plywood
    </Link>
    <Link to="/industries/e-commerce/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.industriesDropdown.ecommerce}
    </Link>
    <Link to="/industries/heavy-machinery/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      Heavy Machinery
    </Link>
     <Link to="/industries/food-beverages/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.industriesDropdown.foodnbeverages}
    </Link>
   <Link to="/industries/retail/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.industriesDropdown.retail}
    </Link>
    <Link to="/industries/agriculture/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      Agri-Commodities & Palm Oil
    </Link>
  </div>
)}
<Link
  to="/products/"
  onClick={() => setIsMenuOpen(false)}
  className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left"
>
  {TEXT.nav.products}
</Link>
<button
  onClick={() => setDrawerToolsOpen(prev => !prev)}
  className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left"
>
  Tools
  <ChevronDown className={`w-4 h-4 transition-transform ${drawerToolsOpen ? "rotate-180" : ""}`} />
</button>
{drawerToolsOpen && (
  <div className="ml-4 flex flex-col space-y-2">
    <Link
      to="/tools/airport-codes/"
      onClick={() => setIsMenuOpen(false)}
      className="text-[#FFFFFF] font-generalsans text-left"
    >
      Airport Codes (IATA/TCAO)
    </Link>
    <Link
      to="/tools/chargeable-weight-calculator/"
      onClick={() => setIsMenuOpen(false)}
      className="text-[#FFFFFF] font-generalsans text-left"
    >
      Chargeable Weight Calculator &amp; CBM
    </Link>
    <Link
      to="/tools/container-load-calculator/"
      onClick={() => setIsMenuOpen(false)}
      className="text-[#FFFFFF] font-generalsans text-left"
    >
      Container Load Calculator
    </Link>
    <Link
      to="/tools/incoterms/"
      onClick={() => setIsMenuOpen(false)}
      className="text-[#FFFFFF] font-generalsans text-left"
    >
      Incoterms Guide
    </Link>
    <Link
      to="/tools/rate-search/"
      onClick={() => setIsMenuOpen(false)}
      className="text-[#FFFFFF] font-generalsans text-left"
    >
      Freight Rate Search
    </Link>
  </div>
)}
<button
  onClick={() => setDrawerAboutOpen(prev => !prev)}
  className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left"
>
  {TEXT.nav.about}
  <ChevronDown className={`w-4 h-4 transition-transform ${drawerAboutOpen ? "rotate-180" : ""}`} />
</button>
{drawerAboutOpen && (
  <div className="ml-4 flex flex-col space-y-2">
    <Link to="/about-us/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.nav.aboutUs}
    </Link>
    
    <Link to="/careers/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      {TEXT.nav.careers}
    </Link>

    <Link to="/be-our-partner/" onClick={() => setIsMenuOpen(false)} className="text-[#FFFFFF] font-generalsans text-left">
      Be our Partner
    </Link>
  </div>
)}
              <Link to="/contact/"
  className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left">
        {TEXT.nav.contact}
      </Link>
      <Link to="/request_a_quote/"
  className="flex items-center justify-between text-[#FFFFFF] font-generalsans hover:text-[#d9edf0] transition-colors text-left">
        Request a Quote
      </Link>
            </div>
          </div>
          </div>
          </>
        )}
      </div>
    </header>
    
  );
}