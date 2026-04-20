import Link from 'next/link';
import { absoluteUrl, site } from '@/lib/site';

export const metadata = {
  title: 'Terms & Conditions',
  description: 'CoffeeRMS Terms & Conditions - Learn about our service terms and usage policies.',
};

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[var(--coffee-cream)] text-[var(--coffee-ink)]">
      <header className="border-b border-[var(--coffee-line)] bg-[color:rgba(247,239,230,0.74)] backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link href="/" className="flex items-center gap-3 text-[var(--coffee-ink)]">
            <span className="h-3 w-3 rounded-full bg-[var(--coffee-copper)]" />
            <span className="font-heading text-[1.7rem] font-semibold tracking-[-0.04em] sm:text-3xl">
              Coffee<span className="text-[var(--coffee-clay)]">RMS</span>
            </span>
          </Link>

          <div className="flex items-center gap-8 text-sm font-semibold text-[var(--coffee-muted)]">
            <Link href="/" className="transition-colors hover:text-[var(--coffee-ink)]">Home</Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-[var(--coffee-ink)]">Privacy Policy</Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-8">
        <h1 className="font-heading text-4xl leading-[0.96] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-5xl lg:text-6xl">
          Terms & Conditions
        </h1>

        <p className="mt-4 text-sm text-[var(--coffee-muted)]">
          Last Updated: April 2026
        </p>

        <p className="mt-6 text-base leading-8 text-[var(--coffee-muted)]">
          For questions about these Terms & Conditions, contact us at{' '}
          <a href="mailto:legal@coffeerms.com" className="text-[var(--coffee-clay)] underline">
            legal@coffeerms.com
          </a>
        </p>

        <div className="mt-12 space-y-12">
          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              1. Acceptance of Terms
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                These Terms & Conditions ("Terms", "Agreement") govern your access to and use of the CoffeeRMS platform, website, and services (collectively, the "Service"). By creating an account, accessing, or using any part of the Service, you agree to be bound by these Terms.
              </p>
              <p>
                If you are using the Service on behalf of an organization, you represent and warrant that you have the authority to bind that organization to these Terms, and your agreement to these Terms will be treated as the agreement of the organization. In that case, "you" and "your" will refer to that organization.
              </p>
              <p>
                If you do not agree to these Terms, you must not access or use the Service. We reserve the right to update or modify these Terms at any time, and your continued use of the Service after such changes constitutes acceptance of the new Terms.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              2. Service Description
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                CoffeeRMS is a comprehensive recruitment management system designed to modernize and streamline the hiring process through conversational AI interfaces and intelligent automation. Our platform provides:
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.1 Core Features
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Job description creation and management with AI assistance</li>
                <li>Candidate profile tracking, management, and deep research capabilities</li>
                <li>AI-powered candidate screening and fit scoring</li>
                <li>Automated interview scheduling and AI interview functionality</li>
                <li>Recruitment campaign management and position allocation</li>
                <li>Integration with ChatGPT and other conversational AI platforms</li>
                <li>Real-time analytics, reporting, and hiring insights</li>
                <li>Team collaboration tools and role-based access controls</li>
                <li>Resume parsing and candidate data extraction</li>
                <li>Communication management and candidate engagement tracking</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.2 Service Availability
              </h3>
              <p>
                We strive to provide continuous access to the Service, but we do not guarantee uninterrupted availability. The Service may be temporarily unavailable due to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Scheduled maintenance and updates</li>
                <li>Emergency repairs or security patches</li>
                <li>Third-party service provider outages</li>
                <li>Force majeure events beyond our control</li>
              </ul>
              <p>
                We will make reasonable efforts to provide advance notice of scheduled maintenance, but we are not liable for any downtime or service interruptions.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.3 Service Modifications
              </h3>
              <p>
                We reserve the right to modify, suspend, or discontinue any aspect of the Service at any time, with or without notice. We may add new features, remove existing features, or change how features work. We are not liable for any modifications, suspensions, or discontinuations of the Service.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              3. User Responsibilities and Acceptable Use
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.1 General Responsibilities
              </h3>
              <p>As a user of CoffeeRMS, you agree to:</p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Provide accurate, current, and complete information during registration and use</li>
                <li>Maintain the security and confidentiality of your account credentials</li>
                <li>Use the Service only for lawful recruitment and hiring purposes</li>
                <li>Comply with all applicable local, state, national, and international laws and regulations</li>
                <li>Respect candidate privacy and data protection rights at all times</li>
                <li>Obtain necessary consents from candidates before processing their data</li>
                <li>Notify us immediately of any unauthorized access or security breach</li>
                <li>Ensure your team members comply with these Terms</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.2 Prohibited Activities
              </h3>
              <p>You agree NOT to:</p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
                <li>Attempt to gain unauthorized access to the Service or related systems</li>
                <li>Use the Service to transmit viruses, malware, or harmful code</li>
                <li>Scrape, crawl, or use automated tools to extract data without permission</li>
                <li>Interfere with or disrupt the Service or servers</li>
                <li>Use the Service for discriminatory hiring practices</li>
                <li>Share your account credentials with unauthorized parties</li>
                <li>Impersonate another person or entity</li>
                <li>Upload false, misleading, or fraudulent information</li>
                <li>Use the Service to spam or harass candidates</li>
                <li>Violate any applicable employment laws or regulations</li>
                <li>Resell or redistribute the Service without authorization</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.3 Compliance with Employment Laws
              </h3>
              <p>
                You are solely responsible for ensuring your use of CoffeeRMS complies with all applicable employment and anti-discrimination laws, including but not limited to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Equal Employment Opportunity (EEO) regulations</li>
                <li>Americans with Disabilities Act (ADA)</li>
                <li>Age Discrimination in Employment Act (ADEA)</li>
                <li>Fair Credit Reporting Act (FCRA) for background checks</li>
                <li>Local and international employment regulations</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              4. Account Registration and Security
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.1 Account Creation
              </h3>
              <p>
                To use CoffeeRMS, you must create an account by providing accurate and complete information. You must be at least 18 years old and have the legal capacity to enter into contracts. If you are creating an account on behalf of an organization, you must have the authority to do so.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.2 Account Security
              </h3>
              <p>
                You are responsible for:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Ensuring your password is strong and unique</li>
                <li>Enabling multi-factor authentication when available</li>
                <li>Restricting access to your account and devices</li>
                <li>Immediately notifying us of any unauthorized access or security breach</li>
              </ul>
              <p>
                We are not liable for any loss or damage arising from your failure to maintain account security.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.3 Account Suspension and Termination
              </h3>
              <p>
                We reserve the right to suspend or terminate your account if:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>You violate these Terms or our policies</li>
                <li>Your account is used for fraudulent or illegal activities</li>
                <li>You fail to pay applicable fees</li>
                <li>Your account poses a security risk</li>
                <li>We are required to do so by law</li>
              </ul>
              <p>
                You may terminate your account at any time through your account settings or by contacting us. Upon termination, you will lose access to the Service and your data may be deleted according to our data retention policies.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              5. Data Protection and Candidate Privacy
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.1 Your Responsibilities as Data Controller
              </h3>
              <p>
                When you use CoffeeRMS to process candidate data, you act as the data controller and are responsible for:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Obtaining necessary consents from candidates before collecting their data</li>
                <li>Providing candidates with appropriate privacy notices</li>
                <li>Ensuring lawful basis for processing candidate personal data</li>
                <li>Complying with all applicable data protection laws (GDPR, CCPA, etc.)</li>
                <li>Responding to candidate data subject requests (access, deletion, etc.)</li>
                <li>Implementing appropriate security measures for candidate data</li>
                <li>Notifying candidates of data breaches when required</li>
                <li>Maintaining records of processing activities</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.2 CoffeeRMS as Data Processor
              </h3>
              <p>
                CoffeeRMS acts as a data processor on your behalf. We will:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Process candidate data only according to your instructions</li>
                <li>Implement appropriate technical and organizational security measures</li>
                <li>Assist you in responding to data subject requests</li>
                <li>Notify you of any data breaches affecting candidate data</li>
                <li>Delete or return candidate data upon termination of service</li>
                <li>Maintain confidentiality of candidate information</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.3 Data Processing Agreement
              </h3>
              <p>
                For customers subject to GDPR or similar regulations, a Data Processing Agreement (DPA) is available upon request. The DPA outlines our respective obligations regarding the processing of personal data.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.4 Candidate Rights
              </h3>
              <p>
                You acknowledge that candidates have rights regarding their personal data, including rights to access, rectification, deletion, and data portability. You are responsible for facilitating these rights and may use CoffeeRMS tools to assist in fulfilling candidate requests.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              6. Intellectual Property Rights
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                6.1 CoffeeRMS Intellectual Property
              </h3>
              <p>
                The Service, including its original content, features, functionality, software, code, designs, graphics, logos, and trademarks, is owned by CoffeeRMS and is protected by:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>International copyright laws</li>
                <li>Trademark laws</li>
                <li>Patent laws</li>
                <li>Trade secret laws</li>
                <li>Other intellectual property rights</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                6.2 Limited License
              </h3>
              <p>
                Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Access and use the Service for your internal business purposes</li>
                <li>Use the Service in accordance with your subscription plan</li>
                <li>Download and use materials provided by us for use with the Service</li>
              </ul>
              <p>
                This license does not include any right to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Resell, redistribute, or sublicense the Service</li>
                <li>Modify, adapt, or create derivative works</li>
                <li>Reverse engineer or decompile the Service</li>
                <li>Remove or alter any proprietary notices</li>
                <li>Use our trademarks without written permission</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                6.3 Your Content
              </h3>
              <p>
                You retain ownership of all content you upload to the Service, including job descriptions, candidate data, and other materials ("Your Content"). By uploading Your Content, you grant us a worldwide, non-exclusive, royalty-free license to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Store, process, and display Your Content to provide the Service</li>
                <li>Use Your Content to improve and develop the Service</li>
                <li>Create anonymized, aggregated data for analytics and research</li>
              </ul>
              <p>
                You represent and warrant that you have all necessary rights to Your Content and that Your Content does not infringe any third-party rights.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                6.4 Feedback
              </h3>
              <p>
                If you provide feedback, suggestions, or ideas about the Service, we may use them without any obligation to you. You grant us a perpetual, irrevocable, worldwide, royalty-free license to use, modify, and incorporate such feedback into the Service.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              7. Fees, Payment, and Billing
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.1 Subscription Plans and Fees
              </h3>
              <p>
                CoffeeRMS offers various subscription plans with different features and pricing. By subscribing to a paid plan, you agree to pay all applicable fees as described in your selected plan. Fees may be based on:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Number of users or seats</li>
                <li>Number of active job postings</li>
                <li>Feature access and usage limits</li>
                <li>Additional services or add-ons</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.2 Billing and Payment
              </h3>
              <p>
                Payments are processed through our third-party payment processors. You agree to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Provide accurate and complete billing information</li>
                <li>Authorize us to charge your payment method for all fees</li>
                <li>Pay all fees when due</li>
                <li>Update your payment information if it changes</li>
                <li>Pay any applicable taxes, including VAT, GST, or sales tax</li>
              </ul>
              <p>
                Subscriptions are billed in advance on a recurring basis (monthly or annually) unless otherwise specified. Your subscription will automatically renew unless you cancel before the renewal date.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.3 Price Changes
              </h3>
              <p>
                We reserve the right to modify our pricing at any time. For existing subscribers:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>We will provide at least 30 days' advance notice of price increases</li>
                <li>Price changes will take effect at your next renewal date</li>
                <li>You may cancel your subscription before the new pricing takes effect</li>
                <li>Continued use after the price change constitutes acceptance</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.4 Refunds and Cancellations
              </h3>
              <p>
                All fees are non-refundable except:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>As required by applicable law</li>
                <li>If we terminate your account without cause</li>
                <li>As specified in a separate written agreement</li>
              </ul>
              <p>
                You may cancel your subscription at any time. Upon cancellation:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>You will retain access until the end of your current billing period</li>
                <li>No refund will be provided for the remaining period</li>
                <li>Your data will be retained according to our data retention policy</li>
                <li>You may export your data before the end of the billing period</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.5 Late Payments and Suspension
              </h3>
              <p>
                If payment fails or is overdue:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>We will attempt to notify you and retry the payment</li>
                <li>We may suspend your access to the Service</li>
                <li>We may charge late fees as permitted by law</li>
                <li>We may terminate your account after a grace period</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              8. Warranties and Disclaimers
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                8.1 Service "As Is"
              </h3>
              <p>
                THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Warranties of merchantability</li>
                <li>Fitness for a particular purpose</li>
                <li>Non-infringement</li>
                <li>Accuracy, reliability, or completeness of information</li>
                <li>Uninterrupted or error-free operation</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                8.2 AI-Generated Content
              </h3>
              <p>
                CoffeeRMS uses artificial intelligence to generate candidate insights, screening results, and other content. You acknowledge that:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>AI-generated content may contain errors or inaccuracies</li>
                <li>You are responsible for reviewing and verifying all AI-generated content</li>
                <li>Final hiring decisions should be made by human reviewers</li>
                <li>We do not guarantee the accuracy or reliability of AI outputs</li>
                <li>You should not rely solely on AI-generated content for hiring decisions</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                8.3 Third-Party Services
              </h3>
              <p>
                The Service may integrate with or link to third-party services (such as ChatGPT, email providers, or calendar applications). We are not responsible for:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>The availability, accuracy, or content of third-party services</li>
                <li>Third-party terms of service or privacy policies</li>
                <li>Any damages arising from your use of third-party services</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                8.4 No Professional Advice
              </h3>
              <p>
                The Service does not provide legal, employment, or professional advice. You should consult with qualified professionals regarding employment law compliance, hiring practices, and other professional matters.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              9. Limitation of Liability
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                9.1 Exclusion of Damages
              </h3>
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, COFFEERMS AND ITS AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Indirect, incidental, special, consequential, or punitive damages</li>
                <li>Loss of profits, revenue, data, or business opportunities</li>
                <li>Cost of substitute services</li>
                <li>Damages arising from unauthorized access to your account</li>
                <li>Damages resulting from third-party services or integrations</li>
                <li>Damages from errors, bugs, or service interruptions</li>
                <li>Damages from AI-generated content or recommendations</li>
                <li>Damages from hiring decisions made using the Service</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                9.2 Liability Cap
              </h3>
              <p>
                OUR TOTAL LIABILITY TO YOU FOR ANY CLAIMS ARISING FROM OR RELATED TO THESE TERMS OR THE SERVICE SHALL NOT EXCEED THE GREATER OF:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>The amount you paid to CoffeeRMS in the 12 months preceding the claim, or</li>
                <li>$100 USD</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                9.3 Exceptions
              </h3>
              <p>
                Some jurisdictions do not allow the exclusion or limitation of certain damages. In such jurisdictions, our liability will be limited to the maximum extent permitted by law.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                9.4 Basis of the Bargain
              </h3>
              <p>
                You acknowledge that these limitations of liability are an essential element of the agreement between you and CoffeeRMS, and that we would not provide the Service without these limitations.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              10. Indemnification
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                You agree to indemnify, defend, and hold harmless CoffeeRMS and its affiliates, officers, directors, employees, agents, and partners from and against any claims, liabilities, damages, losses, costs, or expenses (including reasonable attorneys' fees) arising from or related to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Your use or misuse of the Service</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any laws or regulations</li>
                <li>Your violation of any third-party rights, including intellectual property or privacy rights</li>
                <li>Your Content or any content you submit through the Service</li>
                <li>Your hiring decisions or employment practices</li>
                <li>Claims by candidates regarding their data or treatment</li>
                <li>Your failure to obtain necessary consents from candidates</li>
              </ul>
              <p>
                We reserve the right to assume exclusive defense and control of any matter subject to indemnification, and you agree to cooperate with our defense of such claims.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              11. Dispute Resolution
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                11.1 Informal Resolution
              </h3>
              <p>
                Before filing a formal claim, you agree to contact us at legal@coffeerms.com to attempt to resolve the dispute informally. We will work in good faith to resolve disputes through negotiation.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                11.2 Arbitration
              </h3>
              <p>
                If informal resolution fails, any dispute arising from or relating to these Terms or the Service shall be resolved through binding arbitration, except where prohibited by law. The arbitration shall be:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Conducted by a single arbitrator</li>
                <li>Administered by a recognized arbitration organization</li>
                <li>Held in the jurisdiction where CoffeeRMS is registered or remotely</li>
                <li>Conducted in English</li>
                <li>Subject to confidentiality requirements</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                11.3 Class Action Waiver
              </h3>
              <p>
                You agree that any arbitration or legal proceeding shall be conducted on an individual basis and not as a class action, consolidated action, or representative action. You waive any right to participate in a class action lawsuit or class-wide arbitration.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                11.4 Exceptions to Arbitration
              </h3>
              <p>
                Either party may seek injunctive or equitable relief in court to protect intellectual property rights or confidential information.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              12. Governing Law and Jurisdiction
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                These Terms & Conditions shall be governed by and construed in accordance with the laws of the jurisdiction in which CoffeeRMS is registered, without regard to its conflict of law provisions.
              </p>
              <p>
                To the extent arbitration does not apply, you agree to submit to the exclusive jurisdiction of the courts located in the jurisdiction where CoffeeRMS is registered.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              13. General Provisions
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                13.1 Entire Agreement
              </h3>
              <p>
                These Terms, together with our Privacy Policy and any other agreements referenced herein, constitute the entire agreement between you and CoffeeRMS regarding the Service and supersede all prior agreements and understandings.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                13.2 Severability
              </h3>
              <p>
                If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect, and the invalid provision shall be modified to the minimum extent necessary to make it valid and enforceable.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                13.3 Waiver
              </h3>
              <p>
                Our failure to enforce any right or provision of these Terms shall not constitute a waiver of such right or provision. Any waiver must be in writing and signed by an authorized representative of CoffeeRMS.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                13.4 Assignment
              </h3>
              <p>
                You may not assign or transfer these Terms or your rights under these Terms without our prior written consent. We may assign these Terms without restriction. Any attempted assignment in violation of this section shall be void.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                13.5 Force Majeure
              </h3>
              <p>
                We shall not be liable for any failure or delay in performance due to circumstances beyond our reasonable control, including acts of God, natural disasters, war, terrorism, riots, pandemics, government actions, or internet/telecommunications failures.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                13.6 Survival
              </h3>
              <p>
                Provisions that by their nature should survive termination shall survive, including but not limited to: intellectual property rights, disclaimers, limitations of liability, indemnification, and dispute resolution provisions.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              14. Changes to These Terms
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                We reserve the right to modify these Terms & Conditions at any time. When we make material changes, we will:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Update the "Last Updated" date at the top of this page</li>
                <li>Notify you via email or through a prominent notice on the Service</li>
                <li>Provide a reasonable period for you to review the changes</li>
                <li>Give you the opportunity to terminate your account if you disagree</li>
              </ul>
              <p>
                Your continued use of the Service after the effective date of the updated Terms constitutes your acceptance of the changes. If you do not agree to the updated Terms, you must stop using the Service and may terminate your account.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              15. Contact Information
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                If you have any questions, concerns, or requests regarding these Terms & Conditions, please contact us:
              </p>
              
              <div className="mt-6 rounded-lg border border-[var(--coffee-line)] bg-[var(--coffee-paper)] p-6">
                <p className="font-semibold text-[var(--coffee-ink)]">Legal Department:</p>
                <p>
                  <a href="mailto:legal@coffeerms.com" className="text-[var(--coffee-clay)] underline">
                    legal@coffeerms.com
                  </a>
                </p>
                
                <p className="mt-4 font-semibold text-[var(--coffee-ink)]">General Support:</p>
                <p>
                  <a href="mailto:support@coffeerms.com" className="text-[var(--coffee-clay)] underline">
                    support@coffeerms.com
                  </a>
                </p>
                
              </div>

              <p className="mt-6">
                We aim to respond to all inquiries within 5-7 business days. For urgent legal matters, please indicate "URGENT" in your email subject line.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-[var(--coffee-line)] bg-[var(--coffee-paper)] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--coffee-muted)]">
              © 2026 CoffeeRMS. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm font-semibold text-[var(--coffee-muted)]">
              <Link href="/privacy-policy" className="transition-colors hover:text-[var(--coffee-ink)]">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="transition-colors hover:text-[var(--coffee-ink)]">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
