import { ArrowUp, Linkedin, Mail , Facebook, Clock, MapPin } from 'lucide-react';
import { FaWhatsapp,FaInstagram } from 'react-icons/fa';
import { useRef, useState, useEffect } from 'react';
import { TEXT } from '../constants';
import { Link } from "react-router-dom";
import GlassIcons from '../../components/glassicons';
import { useNavigate, useLocation } from "react-router-dom";
import { PaperSection } from '../../components/PaperSection';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const goHome = () => {
    if (location.pathname === "/") {
      scrollToSection('home'); // already home, just scroll
    } else {
      navigate('/'); // go to homepage from any other route
    }
  };

  const socialItems = [
    { icon: Linkedin, color: 'blue', label: 'LinkedIn', link: 'https://www.linkedin.com/company/saudexglobal/',hoverColor: '#0a66c2' },
    { icon: FaWhatsapp, color: 'green', label: 'WhatsApp', link: 'https://wa.me/6585351308',hoverColor: '#25d366' },
    { icon: Facebook, color: 'blue', label: 'Facebook', link: 'https://www.facebook.com/share/19d9u8W9PA/',hoverColor: '#1877f2' },
    { icon: FaInstagram, color:'purple', label:'Instagram', link:'https://www.instagram.com/saudexglobal?stkn=MWNtb3c5N3E3c3ViNA==', hoverColor:'#E1306C'},
  ];

  const services = [
    { label: 'Cold Chain', to: '/industries/cold-chain/' },
    { label: 'Warehousing', to: '/services/warehousing/' },
    { label: 'Import - Export', to: '/services/impo-expo/' },
    { label: 'FMCG Distribution', to: '/services/fmcg/' },
    { label: 'Freight Forwarding', to: '/services/freight/' },
    { label: 'Supply Chain Logistics', to: '/services/supply-chain/' },
    { label: 'Distribution & Transportation', to: '/services/distribution/' },
    { label: 'Customs Clearance & Compliance', to: '/services/customs/' },
  ];

  const industries=[
    { label: 'HoReCa', to:'/industries/horeca/'},
    { label: 'FMCG', to:'/industries/fmcg-industry/'},
    { label: 'Plywood', to: '/industries/plywood/'},
    { label: 'E-Commerce', to:'/industries/e-commerce/'},
    { label: 'Food & Beverage', to:'/industries/food-beverages/'},
    { label: 'Heavy Machinery', to: '/industries/heavy-machinery/'},
    { label: 'Retail and Wholesale', to:'/industries/retail/'},
    { label: 'Agri-Commodities & Palm Oil', to:'/industries/agriculture/'},


  ]

  const company = [
    { label: 'About Us', to: '/about-us/' },
    { label: 'Tools', to:'/tools/chargeable-weight-calculator/'},
    { label: 'Resources', to:'/shipping-glossary/'},
    { label: 'Careers', to: '/careers/' },
    { label: 'Be Our Partner', to: '/be-our-partner/' },
    ];

  const locations = ['Singapore','Malaysia', 'Saudi Arabia', 'United Arab Emirates' ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowScrollTop(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
    );
    if (footerRef.current) { observer.observe(footerRef.current); }

    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} >
      <PaperSection>
      {/* Tier 1 — logo/Follow Us + Company + Locations + Get in Touch */}
      <div className=" max-w-screen-2xl bg-[#031926]/90 mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 grid grid-cols-1 gap-12 md:grid-cols-4">
        {/* Logo / Follow Us */}
        <div>
          <div className="flex items-center gap-3 mb-4 md:ml-8 md:mt-16">
            <img onClick={goHome} src="/saudex-logo.svg?v=7" alt="Saudex Global" className="h-12 w-[185px] shrink-0 cursor-pointer lg:h-14 lg:w-[215px]" draggable={false} />
          </div>
        </div>

        {/* Company */}
        <div>
          <h2 className="font-generalsans text-[#FFFFFF] text-xs font-medium uppercase tracking-widest mb-5">
            Quick Links
          </h2>
          <ul className="flex flex-col gap-3">
            {company.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-sm font-generalsans font-light text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Locations */}
        <div>
          <h2 className="font-generalsans text-[#FFFFFF] text-xs font-medium uppercase tracking-widest mb-5">
            Locations
          </h2>
          <ul className="flex flex-col gap-3">
            {locations.map((loc) => (
              <li key={loc} className="text-sm text-[#FFFFFF]/70">
                {loc}
              </li>
            ))}
          </ul>
        </div>

        {/* Get in Touch */}
        <div>
          <h2 className="font-generalsans text-[#FFFFFF] text-xs font-medium uppercase tracking-widest mb-5">
            Get in Touch
          </h2>
          <ul className="flex flex-col gap-3">
            <li className="translate-x-1 [&_svg]:transition-colors [&_svg]:duration-300 [&_button:hover_svg]:!text-[#77aca2]">
              <GlassIcons items={socialItems} className="custom-class" />
            </li>
          </ul>
        </div>
      </div>

      

      {/* 2nd grid*/}
      <div className="max-w-screen-2xl mx-auto bg-[#031926]/90  px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 gap-12 md:grid-cols-4">
       <div>

       </div>

        {/* Services Column */}
        <div>
          <h2 className="font-generalsans text-[#FFFFFF] text-xs font-medium uppercase tracking-widest mb-5">
            {TEXT.footer.services}
          </h2>
          <ul className="flex flex-col gap-3">
            {services.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-sm font-generalsans font-light text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Industries COlumn */}
        <div>
          <h2 className="font-generalsans text-[#FFFFFF] text-xs font-medium uppercase tracking-widest mb-5">
            Industries
          </h2>
          <ul className="flex flex-col gap-3">
            {industries.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="text-sm font-generalsans font-light text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
          
        {/* Contact Us */}
        <div>
          <h2 className="font-generalsans text-[#FFFFFF] text-xs font-medium uppercase tracking-widest mb-5">
            Contact Us
          </h2>
          <ul className="flex flex-col gap-3">
            <li className="text-sm font-generalsans font-light text-[#FFFFFF]/50">
    For Sales Inquiries
  </li>
             <li>
              <a
              href="mailto:sales@saudexglobal.com"
      className="flex font-generalsans font-medium items-center gap-2 text-sm text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200"
    >
<Mail className="w-4 h-4 shrink-0" />
      sales@saudexglobal.com

              </a>
            </li>

            <li className="text-sm font-generalsans font-light text-[#FFFFFF]/50" >
    Singapore
</li>
<li>
              <a
              href="https://wa.me/6585351308"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center font-generalsans font-medium gap-2 text-sm text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200"
   >
 <FaWhatsapp className="w-4 h-4 shrink-0" />
      +65 8535 1308
              </a>
            </li>
            <li className="text-sm font-generalsans font-light text-[#FFFFFF]/50">
    Malaysia
  </li>
  <li>
              <a
              href="https://wa.me/601151168040"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center font-generalsans font-medium gap-2 text-sm text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200"
   >
 <FaWhatsapp className="w-4 h-4 shrink-0" />
      +60 11511 68040
              </a>
            </li>
             <li className="text-sm font-generalsans font-light text-[#FFFFFF]/50">
  Business Hours
</li>
<li className="flex items-start gap-2 text-sm font-generalsans font-medium text-[#FFFFFF]/70 ">
  <Clock className="w-4 h-4 shrink-0" />
  <span>
    {/* ADDRESS_LINE_1 */}
    Monday - Friday
  </span>
  <br/>
  <span>
    9:00 AM - 5:00 PM
  </span>
</li>
            <li className="text-sm font-generalsans font-light text-[#FFFFFF]/50">
  Address
</li>
<li className="flex items-start gap-2 text-sm font-generalsans font-medium text-[#FFFFFF]/70">
  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
  <span>
    {/* ADDRESS_LINE_1 */}
    10 Anson Rd, #33-03 International Plaza, Singapore 079903
  </span>
</li>
          </ul>
        </div>

       
      </div>

      
      {/* Bottom bar */}
      <div className="max-w-screen-2xl mx-auto bg-[#031926]/90  px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="text-[#FFFFFF]/70 text-xs font-generalsans font-light">
          {TEXT.footer.copyright}
        </p>
        <div className="flex items-center gap-6 font-generalsand font-light">
          <Link to="/privacy-policy/" className="text-xs text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200">
            {TEXT.nav.policy}
          </Link>
          <Link to="/terms-of-service/" className="text-xs text-[#FFFFFF]/70 hover:text-[#d9edf0] transition-colors duration-200">
            {TEXT.nav.terms}
          </Link>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
          className="
            fixed
            bottom-24
            right-8
            w-14
            h-14
            rounded-full
            border
            border-black/10
            bg-[#031926]/90 
            backdrop-blur-xl
            text-[#d9edf0]
            hover:scale-110
            transition-all
            z-50
          "
        >
          <ArrowUp className="w-5 h-5 mx-auto" />
        </button>
      )}
      </PaperSection>
    </footer>
  );
}