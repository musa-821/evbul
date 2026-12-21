import React from "react";
import { useState } from "react";
import Hero from "../components/Hero.jsx";
import PropertyList from "../components/PropertyList.jsx";
import PropertyForm from "../components/PropertyForm.jsx";

export default function RentPage() {
  const [showForm,setShowForm] = useState(false);
  return <>
    <Hero eyebrow="FIND YOUR EVERYDAY PLACE" title={<>A better way to<br/><em className="text-accent not-italic">feel at home.</em></>} description="Explore rental homes in neighbourhoods that make everyday living easier." image="/images/house2.jpeg">
      <a href="#rentals" className="btn-primary !bg-white !text-brand !border-white">Explore rentals ↘</a>
    </Hero>
    <div id="rentals"><PropertyList listingType="rent"/></div>
    <section className="page-container pb-16"><div className="cta-strip"><div><p className="eyebrow !text-accent">LANDLORDS</p><h2 className="font-display text-3xl text-white mt-2">Have a home to rent?</h2><p className="text-white/65 mt-2">Share your rental listing with people searching for a place to live.</p></div><button className="btn-secondary" onClick={()=>setShowForm(!showForm)}>{showForm ? "Close form" : "List a rental"}</button></div>
      {showForm && <div className="mt-8 max-w-3xl mx-auto"><PropertyForm listingType="rent"/></div>}
    </section>
  </>;
}