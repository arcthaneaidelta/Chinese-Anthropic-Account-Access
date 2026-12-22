import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MarketingNav } from '../../components/navigation/MarketingNav';
import { MarketingFooter } from '../../components/layout/MarketingFooter';
import { ConsultationSection } from '../../components/forms/ConsultationSection';

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#27333D] flex flex-col">
      <MarketingNav solidByDefault />
      <main className="flex-1 pt-[72px]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 pt-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#536B7B] hover:text-[#27333D] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to AETHER Overview
          </Link>
        </div>
        <ConsultationSection compactTop />
      </main>
      <MarketingFooter />
    </div>
  );
};
