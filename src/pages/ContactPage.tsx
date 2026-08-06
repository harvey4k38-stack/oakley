import React, { useState } from 'react';
import { COMPANY_INFO, SERVICES_DATA } from '../data/companyData';
import { Phone, Mail, Clock, MapPin, ShieldCheck, Upload, CheckCircle2, FileText, AlertCircle, Loader2 } from 'lucide-react';

// All enquiries are forwarded to oakleytreesandgreen@gmail.com via FormSubmit (no backend required).
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/oakleytreesandgreen@gmail.com';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [serviceRequired, setServiceRequired] = useState('Tree Surgery');
  const [preferredContact, setPreferredContact] = useState('Phone');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setPhotos([...photos, ...Array.from(e.target.files)]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(false);
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('phone', phone);
    formData.append('email', email);
    formData.append('address', address);
    formData.append('service_required', serviceRequired);
    formData.append('preferred_contact_method', preferredContact);
    if (preferredDate) formData.append('preferred_date', preferredDate);
    formData.append('message', message);
    formData.append('_subject', `New Enquiry from ${name || 'Website'} - Oakley Trees & Green`);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    photos.forEach((file) => formData.append('attachment', file));

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Get In Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            Contact Oakley Trees & Green
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Reach out directly to lead arborist Tom for expert advice or a free site quote.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information Cards (1 Column) */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                <h3 className="font-bold font-serif text-emerald-950 text-lg border-b border-stone-100 pb-2">
                  Direct Contact Details
                </h3>

                <div className="space-y-4 text-xs text-stone-700">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-stone-900 text-sm">{COMPANY_INFO.formattedPhone}</div>
                      <div className="text-[11px] text-stone-500">Direct phone line to Tom (Owner)</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold text-stone-900 text-sm hover:text-emerald-800">
                        {COMPANY_INFO.email}
                      </a>
                      <div className="text-[11px] text-stone-500">Fast email responses</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-stone-900">Mon - Sat: 7:00 AM - 7:00 PM</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-stone-900">West Midlands Base</div>
                      <div className="text-[11px] text-stone-500">Birmingham, Solihull, Dudley, Wolverhampton, Walsall & surrounding areas</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Contact Form (2 Columns) */}
            <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-md">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-emerald-700 mx-auto" />
                  <h3 className="text-2xl font-black font-serif text-emerald-950">Message Sent Successfully!</h3>
                  <p className="text-stone-600 text-sm max-w-md mx-auto">
                    Thank you, {name}. Tom has received your enquiry and will be in touch shortly via {preferredContact}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-black font-serif text-emerald-950 mb-1">
                      Send Us an Enquiry
                    </h3>
                    <p className="text-stone-500 text-xs">
                      Please provide details below for a free, no-obligation quote.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Smith"
                        className="w-full p-3 rounded-xl border border-stone-300 text-sm bg-stone-50 focus:ring-2 focus:ring-emerald-800 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="07123 456789"
                        className="w-full p-3 rounded-xl border border-stone-300 text-sm bg-stone-50 focus:ring-2 focus:ring-emerald-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full p-3 rounded-xl border border-stone-300 text-sm bg-stone-50 focus:ring-2 focus:ring-emerald-800 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Property Address / Postcode *</label>
                      <input
                        type="text"
                        required
                        autoComplete="street-address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Birmingham B1 1AA"
                        className="w-full p-3 rounded-xl border border-stone-300 text-sm bg-stone-50 focus:ring-2 focus:ring-emerald-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Service Required</label>
                      <select
                        value={serviceRequired}
                        onChange={(e) => setServiceRequired(e.target.value)}
                        className="w-full p-3 rounded-xl border border-stone-300 text-sm bg-stone-50 focus:ring-2 focus:ring-emerald-800 focus:outline-none"
                      >
                        {SERVICES_DATA.map((svc) => (
                          <option key={svc.id} value={svc.title}>{svc.title}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Preferred Contact Method</label>
                      <select
                        value={preferredContact}
                        onChange={(e) => setPreferredContact(e.target.value)}
                        className="w-full p-3 rounded-xl border border-stone-300 text-sm bg-stone-50 focus:ring-2 focus:ring-emerald-800 focus:outline-none"
                      >
                        <option value="Phone">Phone Call</option>
                        <option value="Email">Email</option>
                        <option value="WhatsApp">WhatsApp Message</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Upload Photos of Tree / Garden (Optional)</label>
                    <div className="border-2 border-dashed border-stone-300 rounded-2xl p-4 text-center bg-stone-50 cursor-pointer relative">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                      <Upload className="w-6 h-6 text-emerald-800 mx-auto mb-1" />
                      <div className="text-xs font-bold text-stone-800">Click to attach photos</div>
                    </div>
                    {photos.length > 0 && (
                      <div className="text-xs text-emerald-800 font-bold mt-1">
                        {photos.length} photo(s) selected
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">Message / Job Description</label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please describe the tree or garden work required..."
                      className="w-full p-3 rounded-xl border border-stone-300 text-sm bg-stone-50 focus:ring-2 focus:ring-emerald-800 focus:outline-none"
                    ></textarea>
                  </div>

                  {submitError && (
                    <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl p-3.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Something went wrong sending your enquiry. Please try again, or call Tom directly on{' '}
                        <a href={COMPANY_INFO.phoneHref} className="font-bold underline">{COMPANY_INFO.formattedPhone}</a> or
                        email <a href={`mailto:${COMPANY_INFO.email}`} className="font-bold underline">{COMPANY_INFO.email}</a>.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-emerald-900 hover:bg-emerald-950 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold rounded-2xl text-sm shadow-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 text-amber-400 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <FileText className="w-5 h-5 text-amber-400" />
                        <span>Submit Enquiry to Tom</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
