"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    "name": "",
    "email": "",
    "phone": "",
    "age": "",
    "assets": "",
    "financial_goals": "",
    "planning_concerns": "",
    "message": ""
});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setSubmitMessage('Thank you! Message received.');
        setFormData({
    "name": "",
    "email": "",
    "phone": "",
    "age": "",
    "assets": "",
    "financial_goals": "",
    "planning_concerns": "",
    "message": ""
});
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage('Something went wrong. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">

      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-xl z-50 border-b transition-all" style={{ borderColor: '#334155', background: '#0f172add' }}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center py-4">
          <h1 className="text-2xl font-bold gradient-text">WealthWise Advisor</h1>

          <div className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:opacity-70 transition">Features</a>
            <a href="#testimonials" className="hover:opacity-70 transition">Reviews</a>
            <a href="#contact" className="hover:opacity-70 transition">Contact</a>

            <button
              className="rounded-xl px-6 py-2 font-semibold shadow-lg hover:shadow-xl transition"
              style={{ background: '#6366f1' }}
            >
              Get Started
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
            <div className="w-6 h-0.5 mb-1 bg-white"></div>
            <div className="w-6 h-0.5 mb-1 bg-white"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden glass-effect border-t" style={{ borderColor: '#334155' }}>
            <div className="flex flex-col gap-4 p-6">
              <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        
        <section className="text-center py-32 min-h-screen flex items-center justify-center">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Your Partner in Achieving Financial Freedom
            </h1>

            <p className="text-xl md:text-3xl opacity-90 mb-10 max-w-4xl mx-auto">
              At WealthWise Advisor, we help you create a prosperous future with tailored financial advisory services including retirement planning, investment management, tax strategies, and estate planning.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <button
                className="rounded-xl px-12 py-6 text-xl font-bold shadow-2xl transition transform hover:scale-110"
                style={{ background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)' }}
              >
                Schedule Your Free Consultation →
              </button>

              <button
                className="rounded-xl border-2 px-12 py-6 text-xl font-semibold glass-effect transition transform hover:scale-105"
                style={{ borderColor: '#334155' }}
              >
                Learn About Our Services
              </button>
            </div>
          </div>
        </section>
    

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Powerful Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
              <div className="glass-effect rounded-xl p-8 shadow-lg transition transform hover:scale-105">
                <div className="text-5xl mb-4">retirement-planning-icon.png</div>
                <h3 className="text-2xl font-bold mb-3">Customized Retirement Planning</h3>
                <p className="opacity-80">Plan for a comfortable retirement with personalized strategies designed to meet your unique goals and ensure long-term financial security.</p>
              </div>
            
              <div className="glass-effect rounded-xl p-8 shadow-lg transition transform hover:scale-105">
                <div className="text-5xl mb-4">investment-management-icon.png</div>
                <h3 className="text-2xl font-bold mb-3">Investment Management</h3>
                <p className="opacity-80">Grow and preserve your wealth with expert investment management tailored to your risk tolerance and financial objectives.</p>
              </div>
            
              <div className="glass-effect rounded-xl p-8 shadow-lg transition transform hover:scale-105">
                <div className="text-5xl mb-4">tax-strategies-icon.png</div>
                <h3 className="text-2xl font-bold mb-3">Tax Strategies</h3>
                <p className="opacity-80">Optimize your finances with efficient tax planning strategies to minimize liabilities and maximize your savings.</p>
              </div>
            
              <div className="glass-effect rounded-xl p-8 shadow-lg transition transform hover:scale-105">
                <div className="text-5xl mb-4">estate-planning-icon.png</div>
                <h3 className="text-2xl font-bold mb-3">Estate Planning</h3>
                <p className="opacity-80">Secure your legacy with comprehensive estate planning services that ensure your assets are distributed according to your wishes.</p>
              </div>
            
          </div>
        </section>
        

        <section id="testimonials" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Customer Reviews</h2>
          <p className="text-xl text-center opacity-80 mb-12">What people say</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="mb-6 italic">"' + test.get('text', '') + '"</p>
                <div>
                  <div className="font-bold">Sarah Johnson</div>
                  <div className="opacity-70">Entrepreneur</div>
                </div>
              </div>
            
              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="mb-6 italic">"' + test.get('text', '') + '"</p>
                <div>
                  <div className="font-bold">Michael Roberts</div>
                  <div className="opacity-70">Retired Engineer</div>
                </div>
              </div>
            
              <div className="glass-effect rounded-xl p-8 shadow-lg">
                <div className="text-2xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="mb-6 italic">"' + test.get('text', '') + '"</p>
                <div>
                  <div className="font-bold">Emily Davis</div>
                  <div className="opacity-70">Small Business Owner</div>
                </div>
              </div>
            
          </div>
        </section>
        

        {/* Contact Form */}
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>

          <div className="glass-effect rounded-2xl p-12 shadow-2xl">
            
      <form onSubmit={handleSubmit} className="space-y-6">

        
              <div>
                <label className="block mb-2 font-semibold">Full Name *</label>
                <input 
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleFormChange}
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Email *</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Phone Number</label>
                <input 
                  type="tel"
                  name="phone"
                  
                  value={formData.phone}
                  onChange={handleFormChange}
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="123-456-7890"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Age *</label>
                <input 
                  type="number"
                  name="age"
                  required
                  value={formData.age}
                  onChange={handleFormChange}
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="e.g., 35"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Current Assets *</label>
                <input 
                  type="text"
                  name="assets"
                  required
                  value={formData.assets}
                  onChange={handleFormChange}
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="e.g., $500,000"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Financial Goals *</label>
                <textarea 
                  name="financial_goals"
                  required
                  value={formData.financial_goals}
                  onChange={handleFormChange}
                  rows="5"
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="What are your primary financial goals?"
                ></textarea>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Planning Concerns *</label>
                <textarea 
                  name="planning_concerns"
                  required
                  value={formData.planning_concerns}
                  onChange={handleFormChange}
                  rows="5"
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="What concerns do you have about financial planning?"
                ></textarea>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Additional Message</label>
                <textarea 
                  name="message"
                  
                  value={formData.message}
                  onChange={handleFormChange}
                  rows="5"
                  className="w-full rounded-xl px-4 py-3 bg-black bg-opacity-30 border focus:outline-none"
                  style={{ borderColor: '#334155' }}
                  placeholder="Add any additional information or questions."
                ></textarea>
              </div>

        {submitStatus === 'success' && (
          <div className="rounded-xl p-5 text-center font-semibold" style={{ background: '#10b981', color: 'white' }}>
            ✓ {submitMessage}
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="rounded-xl p-5 text-center font-semibold" style={{ background: '#ef4444', color: 'white' }}>
            ✗ {submitMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-xl px-8 py-5 text-xl font-bold shadow-2xl transition transform hover:-translate-y-1 disabled:opacity-50"
          style={{ background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)' }}
        >
          {isSubmitting ? '⏳ Submitting...' : '🚀 Submit'}
        </button>

      </form>
    
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12" style={{ borderColor: '#334155' }}>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="opacity-60">© 2024 WealthWise Advisor • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}
