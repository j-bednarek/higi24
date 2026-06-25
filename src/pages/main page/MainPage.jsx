import { lazy, Suspense } from 'react';
import Header from "./components/Header";
import Offer from "./components/Offer";
const HeaderMenu = lazy(() => import("./components/headerMenu"));
const WhyChoose = lazy(() => import("./components/WhyChoose"));
const Opinions = lazy(() => import("./components/Opinions"));
const Faq = lazy(() => import("./components/Faq"));
const Approaches = lazy(() => import("./components/Approaches"));
const Footer = lazy(() => import("./components/Footer"));

export default function MainPage() {
  return (
    <>
      <Header />
      <Offer />
      
      <Suspense fallback={<div style={{minHeight: '100vh'}} />}>
       <HeaderMenu />
        <WhyChoose />
        <Opinions />
        <Faq />
        <Approaches />
        <Footer />
      </Suspense>
    </>
  );
}