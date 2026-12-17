import MainLayout from "./assets/main_layout";
import SimpleLayout from "./assets/simple_layout";
import Hero from "./components/Home";
import DeferredSection from "./components/DeferredSection";
import Cookies from "./components/cookies";
import { Routes, Route, Navigate, useParams } from "react-router-dom";
import { lazy, Suspense } from "react";
import { loadWebMcpRuntime } from "./webmcpRuntime";
const AboutIntro = lazy(() => import("./components/about"));

const Industries = lazy(() => import("./components/Industries"));
const Stats = lazy(() => import("./components/Stats"));
const ServicePage = lazy(() => import("./pages/service"));
const Customs = lazy(() => import("./pages/services/customs"));
const Distribution = lazy(() => import("./pages/services/distribution"));
const FMCG = lazy(() => import("./pages/services/fmcg"));
const ImpoExpo = lazy(() => import("./pages/services/impo-expo"));
const SCC = lazy(() => import("./pages/services/Supply_chain"));
const Warehousing = lazy(() => import("./pages/services/warehousing"));
const ColdChainPage = lazy(() => import("./pages/industries/cold_chain"));
const ECommercePage = lazy(() => import("./pages/industries/e_commerce"));
const HorecaPage = lazy(() => import("./pages/industries/horeca"));
const FMCGPage = lazy(() => import("./pages/industries/fmcg_industry"));
const AgriPage = lazy(() => import("./pages/industries/agriculture"));
const RetailPage = lazy(() => import("./pages/industries/retail"));
const FoodBevPage = lazy(() => import("./pages/industries/food_beverages"));
const HeavyMachineryPage = lazy(() => import("./pages/industries/heavyMachinery"));
const PlywoodPage = lazy(() => import("./pages/industries/plywood"));
const PrivacyPolicy = lazy(() => import("./pages/privacy_policy"));
const TermsOfService = lazy(() => import("./pages/terms_of_service"));
const Freight = lazy(() => import("./pages/services/freight"));
const Careers = lazy(() => import("./pages/careers"));
const AboutUs = lazy(() => import("./pages/aboutUs"));
const Products = lazy(() => import("./pages/products/products"));
const ContainerLoadCalculator = lazy(() => import("./pages/tools/container_load_calculator"));
const ChargeableWeightCalculator = lazy(() => import("./pages/tools/chargeable_weight_calculator"));
const AirportCodesPage = lazy(() => import("./pages/tools/airport_codes"));
const IncotermsPage = lazy(() => import("./pages/tools/incoterms"));
const RateSearchPage = lazy(() => import("./pages/tools/rate_search"));
const CommodityGuidesPage = lazy(() => import("./pages/resources/commodity"));
const CommodityGuidePage = lazy(() => import("./pages/resources/commodity_guide"));
const HtsCodeFinderPage = lazy(() => import("./pages/resources/hts_code_finder"));
const Team = lazy(() => import("./pages/Team"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const BeOurPartner = lazy(() => import("./pages/BeOurPartner"));
const ShippingGlossary = lazy(() => import("./pages/resources/shipping_glossary"));
const NfcCard = lazy(() => import("./pages/cards/nfcCard"));
const Partnercontact = lazy(async () => {
  await loadWebMcpRuntime();
  return import("./components/partner_contact");
});
const Contact = lazy(async () => {
  await loadWebMcpRuntime();
  return import("./components/Contact");
});

function CommodityGuideRoute() {
  const { slug } = useParams();
  return <CommodityGuidePage slug={slug} />;
}

function App() {
  return (
    <>
    <Cookies />
<Suspense fallback={null}>
      <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <DeferredSection minHeight="80vh">
                <AboutIntro />
              </DeferredSection>
             
              <DeferredSection minHeight="540px">
                <Industries includeSEO={false} />
              </DeferredSection>
              <DeferredSection minHeight="480px">
                <Stats />
              </DeferredSection>
            </>
          }
        />
      </Route>

      <Route element={<MainLayout/>}>
       <Route path="services">
        <Route index element={<AboutIntro />} />
        <Route path="service" element={<ServicePage/>}/>
        <Route path="customs" element={<Customs />} />
        <Route path="distribution" element={<Distribution/>} />
        <Route path="fmcg" element={<FMCG/>} />
        <Route path="freight" element={<Freight/>} />
        <Route path="impo-expo" element={<ImpoExpo/>} />
        <Route path="import-export" element={<ImpoExpo/>} />
        <Route path="supply-chain" element={<SCC/>} />
        <Route path="supply_chain" element={<SCC/>} />
        <Route path="warehousing" element={<Warehousing/>} />
        <Route path="import_export" element={<ImpoExpo/>} />
       </Route>
       <Route path="industries">
        <Route index element={<Industries />} />
        <Route path="e-commerce" element={<ECommercePage/>} />
        <Route path="e_commerce" element={<ECommercePage/>} />
        <Route path="horeca" element={<HorecaPage/>} />
        <Route path="fmcg-industry" element={<FMCGPage/>} />
        <Route path="fmcg_industry" element={<FMCGPage/>} />
        <Route path="retail" element={<RetailPage/>} />
        <Route path="food-beverages" element={<FoodBevPage/>} />
        <Route path="food_beverages" element={<FoodBevPage/>} />
        <Route path="cold-chain" element={<ColdChainPage/>} />
        <Route path="cold_chain" element={<ColdChainPage/>} />
        <Route path="agriculture" element={<AgriPage/>} />
        <Route path="plywood" element={<PlywoodPage/>} />
        <Route path="heavyMachinery" element={<HeavyMachineryPage/>} />
       </Route>
       <Route path="products" element={<Products />} />
       <Route path="aboutUs" element={<AboutUs/>} />
       <Route path="about-us" element={<AboutUs/>} />
       <Route path="team" element={<Team/>} />
       <Route path="case-studies" element={<CaseStudies/>} />
       <Route path="careers" element={<Careers/>} />
       <Route path="commodity">
        <Route index element={<CommodityGuidesPage/>} />
        <Route path=":slug" element={<CommodityGuideRoute/>} />
       </Route>
       <Route path="shipping-glossary" element={<ShippingGlossary/>} />
       <Route path="glossary" element={<Navigate to="/shipping-glossary/" replace />} />
       <Route path="glossary/:slug" element={<ShippingGlossary/>} />
       <Route path="resources">
       <Route path="hts-code-finder" element={<HtsCodeFinderPage/>} />
       <Route path="hts_code_finder" element={<HtsCodeFinderPage/>} />
       <Route path="resources">
        <Route path="hts-code-finder" element={<HtsCodeFinderPage/>} />
        <Route path="hts_code_finder" element={<HtsCodeFinderPage/>} />
       </Route>
       <Route path="commodity">
        <Route index element={<CommodityGuidesPage/>} />
        <Route path=":slug" element={<CommodityGuideRoute/>} />
       </Route>
       <Route path="shipping-glossary" element={<ShippingGlossary/>} />
       <Route path="shipping_glossary" element={<ShippingGlossary/>} />
       <Route path="glossary" element={<ShippingGlossary/>} />
       <Route path="glossary/:slug" element={<ShippingGlossary/>} />
       </Route>
       
       <Route path="tools">
        <Route path="chargeable-weight-calculator" element={<ChargeableWeightCalculator/>} />
        <Route path="chargeable_weight_calculator" element={<ChargeableWeightCalculator/>} />
        <Route path="container-load-calculator" element={<ContainerLoadCalculator/>} />
        <Route path="container_load_calculator" element={<ContainerLoadCalculator/>} />
        <Route path="airport_codes" element={<AirportCodesPage/>} />
         <Route path="incoterms" element={<IncotermsPage/>} />
        <Route path="rate-search" element={<RateSearchPage/>} />
         <Route path="rate_search" element={<RateSearchPage/>} />
       </Route>
      </Route>
      <Route element={<SimpleLayout/>}>
       <Route path="privacy_policy" element ={<PrivacyPolicy/>} />
       <Route path="privacy-policy" element={<PrivacyPolicy/>} />
       <Route path="terms_of_service" element ={<TermsOfService/>} />
       <Route path="terms-of-service" element={<TermsOfService/>} />
       <Route path="BeOurPartner" element={<BeOurPartner/>}/>
       <Route path="be-our-partner" element={<BeOurPartner/>}/>
      <Route path="Contact" element={ <Suspense fallback={null}> <Contact /></Suspense>  }/>
      <Route path="contact" element={ <Suspense fallback={null}> <Contact /></Suspense>  }/>
      <Route path="CTA" element={ <Suspense fallback={null}> <Contact /></Suspense>  }/>
      <Route path="cta" element={ <Suspense fallback={null}> <Contact /></Suspense>  }/>
       <Route path="partner_contact" element={<Partnercontact/>}/>
       <Route path="partner-contact" element={<Partnercontact/>}/>

      </Route>
       <Route path="/nfcCard" element={<NfcCard/>} />
    </Routes>
    </Suspense>
  
</>
  );
}

export default App;