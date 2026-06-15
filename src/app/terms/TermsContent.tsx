"use client";

import PageHero from "@/components/PageHero";

export default function TermsContent() {
    return (
        <main className="min-h-screen bg-background text-text pb-24">
            <PageHero title="Terms of Service" page="terms" />
            <div className="container mx-auto px-6 py-16 max-w-3xl space-y-10 text-text/70 leading-relaxed">

                <section>
                    <h2 className="text-lg font-heading font-semibold text-primary mb-3">1. Engagement</h2>
                    <p>By accessing or using the Prime Edge Interiors &amp; Construction website and services, you agree to be bound by these Terms of Service. Our services include interior design consultation, construction project management, space planning, and fit-out solutions.</p>
                </section>

                <section>
                    <h2 className="text-lg font-heading font-semibold text-primary mb-3">2. Our Process</h2>
                    <p>Our design and construction process is collaborative. Final approval for all materials, designs, and structural changes must be provided by the client in writing before execution begins.</p>
                </section>

                <section>
                    <h2 className="text-lg font-heading font-semibold text-primary mb-3">3. Intellectual Property</h2>
                    <p>All design concepts, drawings, 3D renderings, and project plans produced by Prime Edge remain our intellectual property until full payment has been settled. We reserve the right to photograph completed work for portfolio purposes.</p>
                </section>

                <section>
                    <h2 className="text-lg font-heading font-semibold text-primary mb-3">4. Project Terms</h2>
                    <p>All projects are subject to a formal written agreement outlining scope, timeline, and payment terms. Any changes to the agreed scope must be documented and may affect timelines and costs.</p>
                </section>

                <section>
                    <h2 className="text-lg font-heading font-semibold text-primary mb-3">5. Limitation of Liability</h2>
                    <p>Prime Edge Interiors &amp; Construction is not liable for delays or damages caused by independent third-party entities beyond our direct control.</p>
                </section>

                <section>
                    <h2 className="text-lg font-heading font-semibold text-primary mb-3">6. Termination</h2>
                    <p>Either party may terminate the engagement with 30 days&apos; written notice. The client is responsible for all fees incurred up to the termination date.</p>
                </section>

                <section>
                    <h2 className="text-lg font-heading font-semibold text-primary mb-3">7. Contact</h2>
                    <p>For queries: <a href="mailto:info@primeedgeinteriors.com" className="text-secondary hover:underline">info@primeedgeinteriors.com</a></p>
                </section>

                <p className="text-text/40 text-sm">Last Updated: January 2026</p>
            </div>
        </main>
    );
}
