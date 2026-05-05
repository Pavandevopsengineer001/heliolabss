import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | HelioLabs',
  description: 'Privacy Policy for HelioLabs',
};

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container py-20 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-text-secondary mb-6">
            Last updated: {new Date().toLocaleDateString('en-IN')}
          </p>

          <h2 className="text-2xl font-bold mt-12 mb-4">1. Introduction</h2>
          <p className="text-text-secondary mb-6">
            HelioLabs ("we," "us," "our," or "Company") respects the privacy of our users ("user" or "you").
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you
            visit our website and use our services.
          </p>

          <h2 className="text-2xl font-bold mt-12 mb-4">2. Information We Collect</h2>
          <p className="text-text-secondary mb-6">
            We may collect information about you in a variety of ways. The information we may collect on the
            Site includes:
          </p>
          <ul className="list-disc list-inside space-y-2 text-text-secondary mb-6">
            <li>Personal Data: Name, email address, phone number, shipping address</li>
            <li>Payment Information: Credit card details, billing address</li>
            <li>Device Data: IP address, browser type, operating system</li>
            <li>Usage Data: Pages visited, time spent, links clicked</li>
            <li>Cookies and Similar Technologies</li>
          </ul>

          <h2 className="text-2xl font-bold mt-12 mb-4">3. Use of Your Information</h2>
          <p className="text-text-secondary mb-6">
            Having accurate information about you permits us to provide you with a smooth, efficient, and
            customized experience. Specifically, we may use information collected about you via the Site to:
          </p>
          <ul className="list-disc list-inside space-y-2 text-text-secondary mb-6">
            <li>Process your transactions and send related information</li>
            <li>Email regarding your account or order</li>
            <li>Fulfill and manage purchases, orders, payments, and other transactions related to the Site</li>
            <li>Generate a personal profile about you</li>
            <li>Increase the efficiency and operation of the Site</li>
            <li>Monitor and analyze usage and trends to improve your experience with the Site</li>
            <li>Notify you of updates to the Site</li>
            <li>Offer new products, services, and/or recommendations to you</li>
          </ul>

          <h2 className="text-2xl font-bold mt-12 mb-4">4. Disclosure of Your Information</h2>
          <p className="text-text-secondary mb-6">
            We may share information we have collected about you in certain circumstances:
          </p>
          <ul className="list-disc list-inside space-y-2 text-text-secondary mb-6">
            <li>By Law or to Protect Rights</li>
            <li>Third-Party Service Providers</li>
            <li>Marketing Communications</li>
            <li>Other Third Parties</li>
          </ul>

          <h2 className="text-2xl font-bold mt-12 mb-4">5. Security of Your Information</h2>
          <p className="text-text-secondary mb-6">
            We use administrative, technical, and physical security measures to protect your personal information.
            However, no method of transmission over the Internet or method of electronic storage is 100% secure.
          </p>

          <h2 className="text-2xl font-bold mt-12 mb-4">6. Contact Us</h2>
          <p className="text-text-secondary mb-6">
            If you have questions or comments about this Privacy Policy, please contact us at:
          </p>
          <p className="text-text-secondary">
            Email: support@heliolabs.com<br />
            Phone: +91-XXXXXXXXXX<br />
            Address: India
          </p>
        </div>
      </div>
    </div>
  );
}
