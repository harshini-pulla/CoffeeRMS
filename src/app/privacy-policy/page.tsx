import Link from 'next/link';
import { absoluteUrl, site } from '@/lib/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'CoffeeRMS Privacy Policy - Learn how we protect your data and privacy.',
};

export default function PrivacyPolicy() {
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
            <Link href="/terms-and-conditions" className="transition-colors hover:text-[var(--coffee-ink)]">Terms & Conditions</Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16 sm:px-8">
        <h1 className="font-heading text-4xl leading-[0.96] tracking-[-0.05em] text-[var(--coffee-ink)] sm:text-5xl lg:text-6xl">
          Privacy Policy
        </h1>

        <p className="mt-4 text-sm text-[var(--coffee-muted)]">
          Last Updated: April 2026
        </p>

        <p className="mt-6 text-base leading-8 text-[var(--coffee-muted)]">
          For questions about this Privacy Policy, contact us at{' '}
          <a href="mailto:privacy@coffeerms.com" className="text-[var(--coffee-clay)] underline">
            privacy@coffeerms.com
          </a>
        </p>

        <div className="mt-12 space-y-12">
          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              1. Information We Collect
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                CoffeeRMS collects various types of information to provide, maintain, and improve our recruitment management services. The information we collect falls into several categories:
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                1.1 Account and Organization Information
              </h3>
              <p>
                When you create an account or register your organization with CoffeeRMS, we collect:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Full name, email address, and phone number</li>
                <li>Company name, size, and industry</li>
                <li>Job title and department</li>
                <li>Billing and payment information</li>
                <li>Organization settings and preferences</li>
                <li>User role and access permissions within your organization</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                1.2 Candidate Information
              </h3>
              <p>
                As part of the recruitment process, we collect and process candidate data including:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Personal details (name, contact information, location)</li>
                <li>Professional information (work history, education, skills)</li>
                <li>Resumes, cover letters, and portfolio materials</li>
                <li>Interview recordings, transcripts, and evaluation scores</li>
                <li>Pre-screening questionnaire responses</li>
                <li>Communication history and notes from recruiters</li>
                <li>Social media profiles and professional network links (LinkedIn, GitHub, etc.)</li>
                <li>AI-generated research and fit analysis reports</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                1.3 Recruitment Campaign Data
              </h3>
              <p>
                Information related to your hiring activities:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Job descriptions and position requirements</li>
                <li>Target company lists and industry preferences</li>
                <li>Recruitment campaign configurations and strategies</li>
                <li>Position allocation and team assignments</li>
                <li>Interview schedules and calendar integrations</li>
                <li>Hiring pipeline stages and workflow configurations</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                1.4 Usage and Technical Information
              </h3>
              <p>
                We automatically collect certain information when you use CoffeeRMS:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Device information (type, operating system, browser)</li>
                <li>IP address and geographic location</li>
                <li>Log data (access times, pages viewed, actions taken)</li>
                <li>Performance metrics and error reports</li>
                <li>Feature usage statistics and interaction patterns</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                1.5 Integration Data
              </h3>
              <p>
                When you connect CoffeeRMS with third-party services:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Data from ChatGPT and other conversational AI platforms</li>
                <li>Calendar integration data (Google Calendar, Outlook)</li>
                <li>Email service provider information</li>
                <li>Video conferencing platform data (for AI interviews)</li>
                <li>Authentication tokens and API credentials</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              2. How We Use Your Information
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                CoffeeRMS uses the information we collect for various purposes related to providing and improving our recruitment management platform:
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.1 Service Delivery and Operations
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Provide access to the CoffeeRMS platform and its features</li>
                <li>Process and manage recruitment campaigns and job postings</li>
                <li>Facilitate candidate applications through conversational interfaces</li>
                <li>Enable AI-powered screening and interview scheduling</li>
                <li>Maintain candidate profiles and recruitment pipelines</li>
                <li>Generate deep research reports and fit analysis for candidates</li>
                <li>Process payments and manage billing for subscriptions</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.2 Communication and Collaboration
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Send service-related notifications and updates</li>
                <li>Facilitate communication between recruiters and candidates</li>
                <li>Deliver interview invitations and pre-screening forms</li>
                <li>Share candidate profiles and recruitment updates with team members</li>
                <li>Provide customer support and respond to inquiries</li>
                <li>Send marketing communications (with your consent)</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.3 AI and Machine Learning
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Generate AI-powered candidate insights and recommendations</li>
                <li>Conduct automated screening and fit scoring</li>
                <li>Perform AI interviews and generate transcripts</li>
                <li>Create recruiter summaries and hiring recommendations</li>
                <li>Train and improve our AI models for better accuracy</li>
                <li>Analyze conversation patterns to enhance candidate experience</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.4 Platform Improvement and Analytics
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Analyze usage patterns to enhance user experience</li>
                <li>Monitor platform performance and identify technical issues</li>
                <li>Conduct research and development for new features</li>
                <li>Generate aggregate analytics and industry insights</li>
                <li>Optimize recruitment workflows and processes</li>
                <li>Ensure platform security and prevent fraud</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                2.5 Legal and Compliance
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Comply with legal obligations and regulations</li>
                <li>Enforce our Terms & Conditions and policies</li>
                <li>Protect against fraud, abuse, and security threats</li>
                <li>Respond to legal requests and prevent harm</li>
                <li>Maintain records for audit and compliance purposes</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              3. Data Sharing and Disclosure
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                We do not sell your personal data to third parties. However, we may share information in specific circumstances to provide our services and comply with legal obligations:
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.1 Within Your Organization
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Team members and colleagues based on role-based access controls</li>
                <li>Hiring managers and recruiters involved in specific campaigns</li>
                <li>Organization administrators with appropriate permissions</li>
                <li>Users assigned to specific positions or candidate pipelines</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.2 With Candidates
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Job descriptions and company information during application process</li>
                <li>Interview schedules and pre-screening forms</li>
                <li>Feedback and evaluation results (when appropriate)</li>
                <li>Communication from recruiters and hiring teams</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.3 Service Providers and Partners
              </h3>
              <p>
                We work with trusted third-party service providers who assist us in operating CoffeeRMS:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Cloud hosting and infrastructure providers (AWS, Google Cloud)</li>
                <li>AI and machine learning service providers (OpenAI, Claude AI)</li>
                <li>Video conferencing platforms for AI interviews (LiveKit)</li>
                <li>Email delivery and communication services</li>
                <li>Payment processors and billing systems</li>
                <li>Analytics and monitoring tools</li>
                <li>Customer support and help desk platforms</li>
              </ul>
              <p>
                These service providers are contractually obligated to protect your data and use it only for the purposes we specify.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.4 Legal and Compliance Requirements
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>When required by law, regulation, or legal process</li>
                <li>To respond to government requests or court orders</li>
                <li>To protect our rights, property, or safety</li>
                <li>To prevent fraud, security threats, or illegal activities</li>
                <li>To enforce our Terms & Conditions and policies</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.5 Business Transfers
              </h3>
              <p>
                In the event of a merger, acquisition, reorganization, or sale of assets, your information may be transferred as part of that transaction. We will notify you of any such change and the choices you may have regarding your information.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                3.6 With Your Consent
              </h3>
              <p>
                We may share your information for other purposes with your explicit consent or at your direction.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              4. Data Retention
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                We retain your data for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. Our retention periods vary based on the type of data:
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.1 Account and Organization Data
              </h3>
              <p>
                We retain your account information for the duration of your active subscription and for a reasonable period after account closure to comply with legal obligations and resolve any disputes. Typically, this is 3-7 years depending on local regulations.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.2 Candidate Data
              </h3>
              <p>
                Candidate information is retained according to your organization's data retention policies and applicable employment laws. We recommend reviewing and updating candidate data regularly. You can delete candidate records at any time through the platform, subject to legal requirements.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.3 Interview and Communication Records
              </h3>
              <p>
                Interview transcripts, recordings, and communication history are retained for the duration of the recruitment process and for a period afterward as specified by your organization's policies or legal requirements (typically 1-3 years).
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.4 Usage and Analytics Data
              </h3>
              <p>
                Technical logs and analytics data are typically retained for 12-24 months for security, troubleshooting, and platform improvement purposes. Aggregated and anonymized data may be retained indefinitely for research and analytics.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                4.5 Data Deletion Requests
              </h3>
              <p>
                You may request deletion of your data at any time by contacting us at privacy@coffeerms.com. We will process your request within 30 days, subject to:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Legal obligations to retain certain records</li>
                <li>Ongoing disputes or legal proceedings</li>
                <li>Fraud prevention and security requirements</li>
                <li>Legitimate business purposes (e.g., financial records)</li>
              </ul>
              <p>
                After deletion, some information may remain in backup systems for a limited period before being permanently removed.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              5. Your Rights and Choices
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                Depending on your location and applicable laws (including GDPR, CCPA, and other privacy regulations), you have certain rights regarding your personal information:
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.1 Right to Access
              </h3>
              <p>
                You have the right to request access to the personal information we hold about you. This includes:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>What personal data we collect and process</li>
                <li>The purposes for which we use your data</li>
                <li>The categories of third parties with whom we share your data</li>
                <li>How long we retain your information</li>
                <li>The source of your data if not collected directly from you</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.2 Right to Rectification
              </h3>
              <p>
                You can request correction of inaccurate or incomplete personal information. You can update most information directly through your CoffeeRMS account settings, or contact us for assistance.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.3 Right to Deletion (Right to be Forgotten)
              </h3>
              <p>
                You can request deletion of your personal data in certain circumstances, including:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>The data is no longer necessary for the purposes it was collected</li>
                <li>You withdraw consent and there's no other legal basis for processing</li>
                <li>You object to processing and there are no overriding legitimate grounds</li>
                <li>The data has been unlawfully processed</li>
                <li>Deletion is required to comply with legal obligations</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.4 Right to Data Portability
              </h3>
              <p>
                You have the right to receive your personal data in a structured, commonly used, and machine-readable format. You can export your data through the CoffeeRMS platform or request a copy from us.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.5 Right to Object and Restrict Processing
              </h3>
              <p>
                You can object to or request restriction of processing of your personal data in certain situations:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Object to processing based on legitimate interests</li>
                <li>Object to direct marketing communications</li>
                <li>Object to automated decision-making and profiling</li>
                <li>Request restriction while we verify accuracy of disputed data</li>
                <li>Request restriction instead of deletion</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.6 Right to Withdraw Consent
              </h3>
              <p>
                Where we process your data based on consent, you have the right to withdraw that consent at any time. This will not affect the lawfulness of processing before withdrawal.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.7 Marketing Communications
              </h3>
              <p>
                You can opt out of marketing emails by clicking the "unsubscribe" link in any marketing message or by updating your communication preferences in your account settings. Note that you will still receive essential service-related communications.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                5.8 How to Exercise Your Rights
              </h3>
              <p>
                To exercise any of these rights, please contact us at privacy@coffeerms.com. We will respond to your request within 30 days. You may need to verify your identity before we can process your request.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              6. Data Security
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction:
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                6.1 Technical Security Measures
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Encryption of data in transit using TLS/SSL protocols</li>
                <li>Encryption of sensitive data at rest</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Secure authentication and access controls</li>
                <li>Multi-factor authentication for user accounts</li>
                <li>Regular security patches and updates</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                6.2 Organizational Security Measures
              </h3>
              <ul className="ml-6 list-disc space-y-2">
                <li>Role-based access controls limiting data access to authorized personnel</li>
                <li>Employee training on data protection and security best practices</li>
                <li>Confidentiality agreements with employees and contractors</li>
                <li>Incident response and breach notification procedures</li>
                <li>Regular backup and disaster recovery procedures</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                6.3 Your Responsibility
              </h3>
              <p>
                While we implement robust security measures, you also play a role in protecting your data:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Keep your account credentials confidential</li>
                <li>Use strong, unique passwords</li>
                <li>Enable multi-factor authentication</li>
                <li>Report any suspicious activity immediately</li>
                <li>Log out of your account when using shared devices</li>
              </ul>

              <p className="mt-4">
                Despite our security measures, no system is completely secure. If you believe your account has been compromised, please contact us immediately at privacy@coffeerms.com.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              7. Cookies and Tracking Technologies
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and improve our services.
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.1 Types of Cookies We Use
              </h3>
              
              <p className="font-semibold text-[var(--coffee-ink)]">Essential Cookies</p>
              <p>
                These cookies are necessary for the platform to function properly. They enable core functionality such as security, authentication, and session management. You cannot opt out of these cookies.
              </p>

              <p className="font-semibold text-[var(--coffee-ink)] mt-4">Performance and Analytics Cookies</p>
              <p>
                These cookies help us understand how users interact with CoffeeRMS by collecting anonymous usage data. This includes:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Pages visited and features used</li>
                <li>Time spent on different sections</li>
                <li>Error messages and technical issues</li>
                <li>User flow and navigation patterns</li>
              </ul>

              <p className="font-semibold text-[var(--coffee-ink)] mt-4">Functionality Cookies</p>
              <p>
                These cookies remember your preferences and settings to provide a personalized experience, such as language preferences, display settings, and saved filters.
              </p>

              <p className="font-semibold text-[var(--coffee-ink)] mt-4">Marketing and Advertising Cookies</p>
              <p>
                With your consent, we may use cookies to deliver relevant advertisements and measure campaign effectiveness. These cookies may track your activity across different websites.
              </p>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.2 Third-Party Cookies
              </h3>
              <p>
                We may allow trusted third-party services to set cookies for analytics, advertising, and other purposes:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Google Analytics for usage analytics</li>
                <li>Marketing platforms for campaign tracking</li>
                <li>Customer support tools for help desk functionality</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                7.3 Managing Cookies
              </h3>
              <p>
                You can control cookies through:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Your browser settings (most browsers allow you to refuse or delete cookies)</li>
                <li>Our cookie consent banner when you first visit the site</li>
                <li>Your account preferences for certain functionality cookies</li>
                <li>Opt-out tools provided by third-party services</li>
              </ul>
              <p>
                Note that disabling certain cookies may affect the functionality of CoffeeRMS.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              8. International Data Transfers
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                CoffeeRMS operates globally, and your information may be transferred to, stored, and processed in countries other than your own. These countries may have different data protection laws than your jurisdiction.
              </p>
              
              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                8.1 Legal Safeguards
              </h3>
              <p>
                When we transfer data internationally, we implement appropriate safeguards, including:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Standard Contractual Clauses approved by the European Commission</li>
                <li>Data Processing Agreements with third-party service providers</li>
                <li>Adequacy decisions recognizing equivalent data protection standards</li>
                <li>Binding Corporate Rules for intra-group transfers</li>
              </ul>

              <h3 className="mt-6 font-heading text-xl leading-[1.1] tracking-[-0.03em] text-[var(--coffee-ink)]">
                8.2 Data Processing Locations
              </h3>
              <p>
                Your data may be processed in the following regions:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>United States (primary data centers)</li>
                <li>European Union (for EU customers)</li>
                <li>Other regions where our service providers operate</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              9. Children's Privacy
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                CoffeeRMS is not intended for use by individuals under the age of 16. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us at privacy@coffeerms.com, and we will delete such information.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              10. California Privacy Rights
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                If you are a California resident, you have additional rights under the California Consumer Privacy Act (CCPA):
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Right to know what personal information we collect, use, and disclose</li>
                <li>Right to request deletion of your personal information</li>
                <li>Right to opt out of the sale of personal information (we do not sell personal information)</li>
                <li>Right to non-discrimination for exercising your privacy rights</li>
              </ul>
              <p>
                To exercise these rights, contact us at privacy@coffeerms.com or call our toll-free number. We will verify your identity before processing your request.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              11. Changes to This Privacy Policy
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make material changes, we will:
              </p>
              <ul className="ml-6 list-disc space-y-2">
                <li>Update the "Last Updated" date at the top of this policy</li>
                <li>Notify you via email or through a prominent notice on our platform</li>
                <li>Provide a summary of key changes</li>
                <li>Give you the opportunity to review the updated policy</li>
              </ul>
              <p>
                We encourage you to review this Privacy Policy periodically. Your continued use of CoffeeRMS after changes are posted constitutes your acceptance of the updated policy.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-2xl leading-[1.1] tracking-[-0.04em] text-[var(--coffee-ink)]">
              12. Contact Us
            </h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-[var(--coffee-muted)]">
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              
              <div className="mt-6 rounded-lg border border-[var(--coffee-line)] bg-[var(--coffee-paper)] p-6">
                <p className="font-semibold text-[var(--coffee-ink)]">Email:</p>
                <p>
                  <a href="mailto:privacy@coffeerms.com" className="text-[var(--coffee-clay)] underline">
                    privacy@coffeerms.com
                  </a>
                </p>
                
              </div>

              <p className="mt-6">
                We aim to respond to all privacy-related inquiries within 30 days. For urgent matters, please indicate "URGENT" in your email subject line.
              </p>

              <p className="mt-4">
                If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority.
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
