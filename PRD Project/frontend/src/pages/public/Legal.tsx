import React from 'react';
import { useParams } from 'react-router-dom';

export default function Legal() {
  const { doc } = useParams<{ doc: string }>();

  const renderContent = () => {
    switch (doc) {
      case 'terms':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-white">Terms of Service</h1>
            <p className="text-xs text-gray-500">Effective Date: July 31, 2026</p>
            <hr className="border-white/5" />
            <div className="text-sm text-gray-400 space-y-4 leading-relaxed">
              <p>Welcome to WebEcho, a brand operated under THE CTC AGENCY. By ordering, registering, or activating hosting services with WebEcho, you agree to be bound by these Terms of Service.</p>
              <h3 className="text-base font-bold text-white mt-4">1. Accounts and Registration</h3>
              <p>To access WebEcho dashboards, you must register an account and provide accurate corporate or individual identity parameters. You are solely responsible for maintaining credentials safety.</p>
              <h3 className="text-base font-bold text-white">2. Acceptable Use and Operations</h3>
              <p>You agree to comply with our Acceptable Use Policy. Hosting resources must not be used to distribute malware, host phishing pages, run spam email campaigns, or compile copyrighted media without proper licensing agreements.</p>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
            <p className="text-xs text-gray-500">Effective Date: July 31, 2026</p>
            <hr className="border-white/5" />
            <div className="text-sm text-gray-400 space-y-4 leading-relaxed">
              <p>This Privacy Policy explains how THE CTC AGENCY ("we", "us", "our") collects, processes, and protects customer credentials data collected through the WebEcho hosting platform.</p>
              <h3 className="text-base font-bold text-white mt-4">1. Information Collection</h3>
              <p>We collect your registration details (Name, Address, Company, Phone, Email, GSTIN) and session IP logs to fulfill domain checkouts, billing, tax reporting compliance, and support ticket coordination.</p>
              <h3 className="text-base font-bold text-white">2. Data Sharing</h3>
              <p>We do not sell customer credentials. We share details with WHOIS registrar agents (such as WHMCS APIs) and payment processor gateways (Razorpay) strictly to authenticate and secure transaction products.</p>
            </div>
          </div>
        );

      case 'refund':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-white">Refund Policy</h1>
            <p className="text-xs text-gray-500">Effective Date: July 31, 2026</p>
            <hr className="border-white/5" />
            <div className="text-sm text-gray-400 space-y-4 leading-relaxed">
              <p>At WebEcho, we strive to maintain top-tier infrastructure nodes. If you are not fully satisfied with our hosting packages, review the refund matrices below.</p>
              <h3 className="text-base font-bold text-white mt-4">1. 30-Day Money-Back Guarantee</h3>
              <p>Shared and WordPress hosting plans qualify for a full refund if requested via support ticket within 30 days of the initial order validation date.</p>
              <h3 className="text-base font-bold text-white">2. Exclusions</h3>
              <p>Domain registration fees, domain transfers, SSL Certificates, and Dedicated server resources are non-refundable since external wholesale registers are immediately committed upon ordering.</p>
            </div>
          </div>
        );

      case 'use':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-white">Acceptable Use Policy (AUP)</h1>
            <p className="text-xs text-gray-500">Effective Date: July 31, 2026</p>
            <hr className="border-white/5" />
            <div className="text-sm text-gray-400 space-y-4 leading-relaxed">
              <p>This Acceptable Use Policy defines hosting regulations on the WebEcho network infrastructure.</p>
              <h3 className="text-base font-bold text-white mt-4">1. Prohibited Actions</h3>
              <p>Users must not execute or host: DDoS flood scripts, port scanners, cryptocurrency mining engines, bulk email relays, or child-endangering media content. Violations trigger immediate account suspension without refund eligibility.</p>
            </div>
          </div>
        );

      default:
        // SLA Policy
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-extrabold text-white">Service Level Agreement (SLA)</h1>
            <p className="text-xs text-gray-500">Effective Date: July 31, 2026</p>
            <hr className="border-white/5" />
            <div className="text-sm text-gray-400 space-y-4 leading-relaxed">
              <p>This Service Level Agreement governs WebEcho network connectivity and server uptime guarantees.</p>
              <h3 className="text-base font-bold text-white mt-4">1. 99.99% Network Uptime Guarantee</h3>
              <p>We guarantee 99.99% network uptime for our virtual machines and cloud servers. Uptime is computed monthly, excluding planned maintenance periods announced 24 hours in advance.</p>
              <h3 className="text-base font-bold text-white">2. Credits Matrices</h3>
              <p>If network downtime exceeds 0.01% in a calendar month, you are eligible to request credits to your customer account dashboard: 5% of monthly bill value for 99.9% uptime, and up to 50% value for drop-outs below 99% uptime.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28">
      <div className="rounded-2xl glass-panel p-6 sm:p-10 card-shine">
        {renderContent()}
      </div>
    </div>
  );
}
