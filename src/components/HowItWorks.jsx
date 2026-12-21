import React from "react";
const steps = [
  ["01","Explore","Browse available homes for sale or rent."],
  ["02","Share your needs","Submit a housing request or contact the team."],
  ["03","Connect","Take the next step with the property owner or EVbul team."]
];
export default function HowItWorks() {
  return <div className="grid md:grid-cols-3 gap-8">{steps.map(([n,title,text])=><div key={n} className="border-t border-line pt-5"><span className="text-accent font-display text-3xl">{n}</span><h3 className="font-display text-2xl mt-4">{title}</h3><p className="text-muted mt-2 text-sm leading-7">{text}</p></div>)}</div>;
}
