"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="medium"
        background="blurBottom"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "reviews",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Spark & Volt"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Spark & Volt Electric"
      description="Certified residential and commercial electrical services. Safety-first, reliable, and professional solutions for every project."
      buttons={[
        {
          text: "Get a Quote",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/professional-electrician-working-on-a-mo-1774609870899-81a099b8.png",
          imageAlt: "Electrician working",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Trusted Local Expertise"
      description="With over 15 years of experience, our licensed technicians provide high-quality electrical work. We focus on safety, reliability, and code compliance in every home."
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/a-friendly-experienced-professional-elec-1774609870243-2020615e.png"
      imageAlt="Friendly electrician holding testing tools"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSix
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          title: "Lighting Installation",
          description: "Indoor and outdoor aesthetic lighting upgrades.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/iconic-residential-lighting-installation-1774609870801-20ca2238.png",
        },
        {
          id: 2,
          title: "Smart Home Integration",
          description: "Professional installation for security and convenience systems.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/electrician-performing-smart-home-securi-1774609872989-dc22c8e5.png",
        },
        {
          id: 3,
          title: "Emergency Repair",
          description: "Rapid response for dangerous wiring and power issues.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/emergency-electrical-repair-focus-on-wir-1774609870604-1a456025.png",
        },
      ]}
      title="Our Professional Services"
      description="From emergency repairs to full home automation and security lighting installations."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alice T.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/portrait-of-a-happy-residential-client-a-1774609870508-8f26240b.png",
        },
        {
          id: "2",
          name: "Bob M.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/portrait-of-a-happy-residential-client-a-1774609871892-c6dbd0a9.png",
        },
        {
          id: "3",
          name: "Charlie D.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/portrait-of-a-happy-residential-client-a-1774609870590-47e86c34.png",
        },
        {
          id: "4",
          name: "David W.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BWfb8l4nHxWuSsYxr2hnezrOG0/portrait-of-a-happy-residential-client-a-1774609870317-70197aee.png",
        },
      ]}
      cardTitle="Client Experiences"
      cardAnimation="slide-up"
      cardTag="Testimonials"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Are you licensed?",
          content: "Yes, we are fully licensed and bonded for all electrical work.",
        },
        {
          id: "2",
          title: "Do you offer emergency service?",
          content: "Yes, we have 24/7 emergency response for urgent safety issues.",
        },
        {
          id: "3",
          title: "What areas do you serve?",
          content: "We serve all metro areas and surrounding suburbs within 30 miles.",
        },
      ]}
      ctaTitle="Ready for your project?"
      ctaDescription="Contact us today to schedule your consultation. We are ready to help."
      ctaButton={{
        text: "Call Now",
        href: "tel:5550199",
      }}
      ctaIcon={Phone}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Lighting",
              href: "#services",
            },
            {
              label: "Smart Home",
              href: "#services",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Spark & Volt Electric. All rights reserved."
      bottomRightText="Licensed #EL-12345"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
