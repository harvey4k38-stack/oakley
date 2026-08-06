import React from 'react';
import { COMPANY_INFO } from '../data/companyData';

interface PrivacyTermsPageProps {
  viewMode: 'privacy' | 'terms';
}

export const PrivacyTermsPage: React.FC<PrivacyTermsPageProps> = ({ viewMode }) => {
  return (
    <div className="font-sans text-stone-800 bg-stone-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-sm space-y-6">
        <h1 className="text-3xl font-black font-serif text-emerald-950 border-b border-stone-200 pb-4">
          {viewMode === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>

        {viewMode === 'privacy' ? (
          <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <p><strong>Last Updated: August 2026</strong></p>
            <p>
              At <strong>Oakley Trees & Green</strong> (run by Tom), we are committed to safeguarding your personal privacy. This Privacy Policy outlines how we collect, store, and utilize personal details provided through our website or quote enquiry forms.
            </p>
            <h3 className="text-base font-bold text-emerald-950 pt-2">1. Information We Collect</h3>
            <p>When you fill out an enquiry form or request a free quote, we collect your name, phone number, email address, property postcode, and any uploaded tree or garden photographs.</p>
            <h3 className="text-base font-bold text-emerald-950 pt-2">2. How We Use Your Data</h3>
            <p>Your details are strictly used to respond to your quote requests, perform site visits, issue written estimates, and execute agreed arboricultural or garden services. We never sell or transfer your data to third parties.</p>
            <h3 className="text-base font-bold text-emerald-950 pt-2">3. Contact Us</h3>
            <p>For any privacy enquiries, please contact Tom directly at {COMPANY_INFO.email} or call {COMPANY_INFO.formattedPhone}.</p>
          </div>
        ) : (
          <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <p><strong>Last Updated: August 2026</strong></p>
            <p>
              By commissioning services from <strong>Oakley Trees & Green</strong>, clients agree to the following standard business terms:
            </p>
            <h3 className="text-base font-bold text-emerald-950 pt-2">1. Quotations & Pricing</h3>
            <p>All written estimates provided by Oakley Trees & Green remain valid for 30 days from date of issue. Prices include 100% waste clearance unless explicitly specified otherwise in writing.</p>
            <h3 className="text-base font-bold text-emerald-950 pt-2">2. Safety & Property Access</h3>
            <p>Clients must ensure safe and unobstructed garden gate access for tools, climbing gear, and equipment. Clients are responsible for identifying hidden underground cables or irrigation pipes prior to any digging or root work.</p>
            <h3 className="text-base font-bold text-emerald-950 pt-2">3. Cancellation Policy</h3>
            <p>We request at least 48 hours notice for any appointment cancellations or schedule shifts.</p>
          </div>
        )}
      </div>
    </div>
  );
};
