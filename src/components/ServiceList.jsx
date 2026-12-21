import React from "react";
import { Home, KeyRound, Megaphone, Search } from "lucide-react";

const services = [
  {icon:Home,title:"Property Sales",text:"Helping property owners connect with potential buyers through clear, considered listings."},
  {icon:KeyRound,title:"Property Rentals",text:"Helping landlords reach tenants and helping renters explore suitable homes."},
  {icon:Megaphone,title:"Property Marketing",text:"Presenting properties with useful details so the right people can discover them."},
  {icon:Search,title:"Housing Assistance",text:"A simple way to tell us what you need when searching for your next home."}
];
export default function ServicesList() {
  return <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{services.map(s=><article key={s.title} className="service-card"><span className="service-icon"><s.icon size={24} /></span><h3 className="font-display text-xl mt-5">{s.title}</h3><p className="text-muted text-sm mt-3 leading-7">{s.text}</p></article>)}</div>;
}