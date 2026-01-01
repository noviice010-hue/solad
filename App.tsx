
import React, { useState } from 'react';
import { Page } from './types';
import Layout from './components/Layout';
import Hero from './components/Hero';
import InquiryBot from './components/InquiryBot';
import { 
  PRODUCTS, 
  INDUSTRIES, 
  COMPANY_NAME, 
  ADDRESS, 
  PHONE_NUMBERS, 
  EMAIL_ADDRESSES,
  CAC_REG
} from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-24 pb-24">
            <Hero 
              onContactClick={() => setCurrentPage('contact')} 
              onExploreClick={() => setCurrentPage('products')} 
            />
            
            {/* Quick Intro */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-blue-900 text-sm font-bold tracking-widest uppercase mb-4">About Solag Allied</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Premium Chemical Solutions Since 2017</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Solag Allied Chemicals Limited is a Lagos-based chemical distribution powerhouse, serving major industries across Nigeria. We specialize in sourcing high-performance chemicals that meet international safety and quality standards.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="border-l-4 border-blue-600 pl-4">
                    <p className="text-2xl font-bold text-blue-900">50+</p>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Quality Products</p>
                  </div>
                  <div className="border-l-4 border-blue-600 pl-4">
                    <p className="text-2xl font-bold text-blue-900">200+</p>
                    <p className="text-xs text-gray-500 uppercase font-semibold">Active Clients</p>
                  </div>
                </div>
                <button 
                  onClick={() => setCurrentPage('about')}
                  className="mt-10 text-blue-700 font-bold flex items-center hover:underline group"
                >
                  Learn more about our heritage
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
              </div>
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/chemical-lab/800/600" 
                  alt="Laboratory" 
                  className="rounded-2xl shadow-2xl object-cover w-full h-[400px]"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl hidden sm:block">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-900" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.24.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">Certified Compliance</p>
                      <p className="text-xs text-gray-500">ISO & NAFDAC Regulatory Standard</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Why Choose Us */}
            <section className="bg-gray-100 py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <h2 className="text-blue-900 text-sm font-bold tracking-widest uppercase mb-4">Value Proposition</h2>
                  <h3 className="text-3xl font-bold text-gray-900">Why Companies Trust Solag Allied</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  {[
                    { title: "Quality Assurance", desc: "Every batch is tested to ensure it meets strict purity standards before delivery.", icon: "✅" },
                    { title: "Reliable Logistics", desc: "Nationwide distribution network with on-time delivery commitments across Nigeria.", icon: "🚛" },
                    { title: "Expert Support", desc: "Our technical team provides application guidance for all our chemical products.", icon: "👨‍🔬" }
                  ].map((feature, i) => (
                    <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="text-4xl mb-6">{feature.icon}</div>
                      <h4 className="text-xl font-bold text-blue-900 mb-4">{feature.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Industries */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex justify-between items-end mb-12">
                  <div className="max-w-xl">
                    <h2 className="text-blue-900 text-sm font-bold tracking-widest uppercase mb-4">Our Reach</h2>
                    <h3 className="text-3xl font-bold text-gray-900">Industries We Empower</h3>
                  </div>
                  <button 
                    onClick={() => setCurrentPage('industries')}
                    className="hidden sm:block text-blue-700 font-bold hover:underline"
                  >
                    View all industries
                  </button>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {INDUSTRIES.map(industry => (
                    <div key={industry.id} className="group relative rounded-2xl overflow-hidden shadow-lg h-80">
                      <img src={industry.imageUrl} alt={industry.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/40 to-transparent flex flex-col justify-end p-6">
                        <h4 className="text-xl font-bold text-white mb-2">{industry.name}</h4>
                        <p className="text-blue-100 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {industry.description}
                        </p>
                      </div>
                    </div>
                 ))}
               </div>
            </section>
          </div>
        );

      case 'about':
        return (
          <div className="py-24 space-y-24">
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-8 italic">Pioneering Excellence in Chemical Distribution</h1>
                <p className="text-xl text-gray-600 leading-relaxed font-light mb-8">
                  Founded in 2017, {COMPANY_NAME} was established with a clear vision: to bridge the gap between global chemical innovation and Nigerian industrial needs.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-12 mt-16">
                <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-2xl font-bold text-blue-900 mb-6">Our Mission</h3>
                  <p className="text-gray-600 leading-relaxed italic">
                    "To supply certified high-purity chemical raw materials that empower Nigerian industries to produce superior products safely and sustainably, while maintaining the highest levels of regulatory compliance."
                  </p>
                </div>
                <div className="bg-blue-900 p-10 rounded-3xl shadow-xl text-white">
                  <h3 className="text-2xl font-bold mb-6">Our Commitment</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✔</span>
                      <span>Zero-compromise on safety and product integrity.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✔</span>
                      <span>100% Transparency in sourcing and importation.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">✔</span>
                      <span>Strong adherence to NAFDAC and SON guidelines.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="bg-slate-50 py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold mb-12">Regulatory Compliance</h2>
                <div className="flex flex-wrap justify-center gap-12">
                   <div className="w-48 h-48 bg-white rounded-full flex flex-col items-center justify-center p-6 shadow-md">
                      <p className="text-blue-900 font-bold text-xl mb-2">CAC</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest">{CAC_REG}</p>
                   </div>
                   <div className="w-48 h-48 bg-white rounded-full flex flex-col items-center justify-center p-6 shadow-md">
                      <p className="text-blue-900 font-bold text-xl mb-2">NAFDAC</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center">Licensed Importer</p>
                   </div>
                   <div className="w-48 h-48 bg-white rounded-full flex flex-col items-center justify-center p-6 shadow-md">
                      <p className="text-blue-900 font-bold text-xl mb-2">SON</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center">Standard Org of Nigeria</p>
                   </div>
                </div>
              </div>
            </section>
          </div>
        );

      case 'products':
        return (
          <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <h1 className="text-4xl font-bold text-blue-900 mb-4">Our Product Catalog</h1>
              <p className="text-gray-600 max-w-2xl">
                Browse our extensive range of high-performance chemicals. Can't find what you need? Our AI assistant or sales team can help source specific items for you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PRODUCTS.map(product => (
                <div key={product.id} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-2 block">{product.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-900 transition-colors">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed">{product.description}</p>
                  
                  <div className="mb-8">
                    <h4 className="text-[10px] font-bold uppercase text-gray-400 mb-2">Common Uses</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.useCases.map((use, i) => (
                        <span key={i} className="text-[10px] bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-100">{use}</span>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => setCurrentPage('contact')}
                    className="w-full py-3 rounded-lg border-2 border-blue-900 text-blue-900 font-bold text-sm hover:bg-blue-900 hover:text-white transition-all"
                  >
                    Request Pricing
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'industries':
        return (
          <div className="py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
              <h1 className="text-4xl font-bold text-blue-900 mb-6">Expertise Across All Sectors</h1>
              <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                We understand that every industry has unique chemical requirements. Our solutions are tailored to meet the specific technical challenges of Nigeria's growing industrial landscape.
              </p>
            </div>

            <div className="space-y-32">
              {INDUSTRIES.map((ind, i) => (
                <section key={ind.id} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}>
                  <div className="flex-1">
                    <img src={ind.imageUrl} alt={ind.name} className="rounded-3xl shadow-2xl h-[450px] w-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-blue-900 mb-6">{ind.name}</h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">{ind.description}</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <h4 className="font-bold text-sm text-blue-900 mb-2">Compliant Sourcing</h4>
                        <p className="text-xs text-gray-500">Industry-specific regulatory approvals maintained.</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <h4 className="font-bold text-sm text-blue-900 mb-2">Technical Grade</h4>
                        <p className="text-xs text-gray-500">Correct concentrations for optimal output.</p>
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h1 className="text-4xl font-bold text-blue-900 mb-8">Let's Discuss Your Chemical Needs</h1>
                <p className="text-lg text-gray-600 mb-12">
                  Our sales and technical support teams are ready to provide the solutions your business needs. Reach out via the form, or use our contact details below.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Our Office</h4>
                      <p className="text-gray-600 text-sm">{ADDRESS}</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-2xl">📞</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Phone</h4>
                      {PHONE_NUMBERS.map(n => <p key={n} className="text-gray-600 text-sm">{n}</p>)}
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mr-4 mt-1">
                      <span className="text-2xl">✉️</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Email</h4>
                      {EMAIL_ADDRESSES.map(e => <p key={e} className="text-gray-600 text-sm">{e}</p>)}
                    </div>
                  </div>
                </div>

                {/* Placeholder Map */}
                <div className="mt-12 h-64 bg-gray-200 rounded-2xl flex items-center justify-center overflow-hidden grayscale border border-gray-300">
                  <div className="text-center">
                    <span className="text-3xl block mb-2">🗺️</span>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Lagos Office Location</p>
                    <p className="text-[10px] text-gray-400">Google Maps Integration Placeholder</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-blue-900 mb-8">Send a Message</h3>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Quote request received! We'll contact you within 24 hours."); }}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Full Name</label>
                      <input type="text" className="w-full bg-gray-50 border-0 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-900" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Company Name</label>
                      <input type="text" className="w-full bg-gray-50 border-0 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-900" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Work Email</label>
                    <input type="email" className="w-full bg-gray-50 border-0 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-900" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Chemical Required</label>
                    <select className="w-full bg-gray-50 border-0 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-900">
                       <option>Industrial Chemicals</option>
                       <option>Food-Grade Chemicals</option>
                       <option>Pharma Chemicals</option>
                       <option>Cleaning Agents</option>
                       <option>Other / Not Sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Message / Specifications</label>
                    <textarea rows={4} className="w-full bg-gray-50 border-0 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-900"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-blue-900 text-white font-bold py-4 rounded-lg shadow-lg hover:bg-blue-800 transition-all">
                    Send Quote Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
      {renderContent()}
      <InquiryBot />
    </Layout>
  );
};

export default App;
