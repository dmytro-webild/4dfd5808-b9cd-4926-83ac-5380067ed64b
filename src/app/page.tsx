"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Briefcase, Car, Crown, Mountain, Sparkles, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="fluid"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Picks",
          id: "#products",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="AMR"
    />
  </div>

  <div id="home" data-section="home">
      <HeroOverlayTestimonial
      title="AMR: Beyond the Ordinary"
      description="Welcome to the world of Amr, where luxury meets ambition. Explore a journey of passion, success, and unparalleled style. Redefining what's possible, one experience at a time."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@sarah.influencer",
          testimonial: "Amr's dedication is truly inspiring! His insights into achieving a balanced, high-performance lifestyle are invaluable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5358.jpg",
          imageAlt: "Sarah J. Testimonial",
        },
        {
          name: "Mark T.",
          handle: "@mark_biz",
          testimonial: "A true visionary. Amr consistently delivers excellence and sets new standards in personal branding and success.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/serious-african-man-looking_171337-9848.jpg",
          imageAlt: "Mark T. Testimonial",
        },
        {
          name: "Emily C.",
          handle: "@emily.style",
          testimonial: "Following Amr's journey is always a treat. His unique perspective and authentic approach are incredibly engaging.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-therapy-close-up_23-2148928794.jpg",
          imageAlt: "Emily C. Testimonial",
        },
        {
          name: "David K.",
          handle: "@david_luxe",
          testimonial: "Amr represents the pinnacle of modern success. His passion for quality and impact shines through in everything he does.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-beautiful-smiling-female-trendy-summer-dress-sexy-carefree-blond-woman-posing-near-beige-wall-studio-positive-model-having-fun-indoors-cheerful-happy-taking-selfie_158538-27113.jpg",
          imageAlt: "David K. Testimonial",
        },
        {
          name: "Sophia R.",
          handle: "@sophia.adventures",
          testimonial: "From breathtaking visuals to profound thoughts, Amr's content consistently pushes boundaries and inspires us all.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/person-indian-origin-having-fun_23-2150285285.jpg",
          imageAlt: "Sophia R. Testimonial",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/black-businessman-sad-expression_1194-2739.jpg",
          alt: "User avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/senior-business-woman-smiling_1187-1564.jpg",
          alt: "User avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/vertical-shot-scientific-investigator-does-research-wears-white-coat-rubber-gloves-works-laboratory-looks-attentively-aside-breaks-through-paper_273609-54204.jpg",
          alt: "User avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-having-videocall-smartphone-while-out-city_23-2150808383.jpg",
          alt: "User avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sleepy-mixed-race-man-portrait-deep-blue-background_633478-2106.jpg",
          alt: "Sleepy mixed race man portrait on a deep blue background",
        },
      ]}
      avatarText="Join the community of 100K+ followers"
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ET5JZD1IKXvLtUJMAJapPcKVe9/uploaded-1780189762507-4o7n4qaw.jpg"
      imageAlt="Amr leaning on a luxury sports car in a scenic field"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Who is Amr?"
      description={[
        "Amr is a multifaceted personality, known for his distinctive blend of entrepreneurial spirit, refined taste, and influential presence. His journey is a testament to unwavering dedication and a passion for pushing limits, whether in business, luxury lifestyle, or community engagement. He embodies the modern vision of success, where ambition is met with authenticity.",
        "With a keen eye for quality and a drive for impact, Amr inspires a global audience to pursue their best lives. From navigating bustling cityscapes to embracing serene landscapes, every aspect of his life reflects a commitment to excellence and a desire to connect with those who share his vision for an extraordinary existence. Discover the man behind the brand and join a movement towards purposeful living.",
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          icon: Sparkles,
          title: "Luxury Lifestyle",
          description: "Curated experiences and a taste for the exquisite, shared with an appreciative audience.",
        },
        {
          icon: Car,
          title: "Automotive Passion",
          description: "A deep-seated love for high-performance vehicles, showcased through thrilling content and insights.",
        },
        {
          icon: Users,
          title: "Community Engagement",
          description: "Connecting with followers, inspiring personal growth, and fostering a positive online space.",
        },
        {
          icon: Mountain,
          title: "Personal Growth",
          description: "A journey of continuous self-improvement, facing challenges, and celebrating achievements.",
        },
        {
          icon: Crown,
          title: "Unmatched Influence",
          description: "Shaping trends and inspiring aspirations across diverse industries and demographics.",
        },
        {
          icon: Briefcase,
          title: "Entrepreneurial Spirit",
          description: "Venturing into new opportunities and building a brand that resonates with ambition.",
        },
      ]}
      title="AMR's Core Principles"
      description="Explore the pillars that define Amr's journey and impact on his audience."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Chronograph",
          price: "$1,200",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-businessman-working-city_1157-20937.jpg",
          imageAlt: "Signature Chronograph Watch",
        },
        {
          id: "p2",
          name: "Elite Aviator Shades",
          price: "$350",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-bronze-make-up-black-golden-dress-posing-seascape_343596-391.jpg",
          imageAlt: "Elite Aviator Sunglasses",
        },
        {
          id: "p3",
          name: "Luxury Leather Backpack",
          price: "$899",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-luggage-trips_23-2148927403.jpg",
          imageAlt: "Luxury Leather Backpack",
        },
        {
          id: "p4",
          name: "Performance Wheel Kit",
          price: "$2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-metallic-car_23-2151113206.jpg",
          imageAlt: "High Performance Wheel Kit",
        },
        {
          id: "p5",
          name: "Executive Wallet",
          price: "$200",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-young-businessman-handsome-model-man-dressed-elegant-brown-suit-with-accessories_158538-11200.jpg",
          imageAlt: "Executive Leather Wallet",
        },
        {
          id: "p6",
          name: "Premium Wireless Headset",
          price: "$499",
          imageSrc: "http://img.b2bpic.net/free-photo/blonde-girl-listening-music-headphones-close-up_23-2148381820.jpg",
          imageAlt: "Premium Wireless Headset",
        },
      ]}
      title="Amr's Curated Picks"
      description="Discover exclusive items and luxury essentials hand-picked by Amr, reflecting his signature style and quality."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Luxury Motors",
        "Elite Style Co.",
        "Global Ventures",
        "Apex Fitness",
        "Tech Innovators",
        "Premium Lifestyle",
        "Dynamic Brands",
      ]}
      title="Trusted by Leading Brands"
      description="Amr collaborates with top-tier brands and partners who share his commitment to excellence and innovation."
      showCard={false}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1M+",
          title: "Global Reach",
          description: "Engaging a vast audience across all digital platforms.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ET5JZD1IKXvLtUJMAJapPcKVe9/uploaded-1780189762507-p7d3jwys.png",
          imageAlt: "Amr arriving at an event",
        },
        {
          id: "m2",
          value: "100%",
          title: "Content Authenticity",
          description: "Dedicated to creating genuine and relatable experiences for followers.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ET5JZD1IKXvLtUJMAJapPcKVe9/uploaded-1780189762507-jje5l7qa.png",
          imageAlt: "Amr with his dog",
        },
        {
          id: "m3",
          value: "50+",
          title: "Brand Collaborations",
          description: "Successful partnerships with world-renowned luxury and lifestyle brands.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ET5JZD1IKXvLtUJMAJapPcKVe9/uploaded-1780189762508-yksfp43t.png",
          imageAlt: "Amr inside a car",
        },
      ]}
      title="Amr's Impact & Achievements"
      description="Quantifying the reach and influence of a journey that resonates globally."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Anya Sharma",
          role: "Lifestyle Blogger",
          company: "Anya's Luxe Life",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-man-showing-thumbs-up-chair-home_23-2148112737.jpg",
          imageAlt: "Anya Sharma",
        },
        {
          id: "t2",
          name: "Ben Carter",
          role: "Automotive Enthusiast",
          company: "Velocity Magazine",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blond-businessman-happy-expression_1194-3796.jpg",
          imageAlt: "Ben Carter",
        },
        {
          id: "t3",
          name: "Chloe Davies",
          role: "Entrepreneur",
          company: "InnovateHub",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-wearing-raincoat_23-2148750328.jpg",
          imageAlt: "Chloe Davies",
        },
        {
          id: "t4",
          name: "Liam Foster",
          role: "Digital Creator",
          company: "NextGen Media",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-sunny-fashion-portrait-young-stylish-woman-walking-street-with-camera-smiling-enjoy-weekends-make-photo-her-travel-old-retro-photocamera-vintage_639032-2502.jpg",
          imageAlt: "Liam Foster",
        },
        {
          id: "t5",
          name: "Mia Williams",
          role: "Community Leader",
          company: "Inspire Collective",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-young-person-waving-streets_23-2148576170.jpg",
          imageAlt: "Mia Williams",
        },
        {
          id: "t6",
          name: "Noah Brown",
          role: "Luxury Consultant",
          company: "Elite Advisory",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12313.jpg",
          imageAlt: "Noah Brown",
        },
      ]}
      kpiItems={[
        {
          value: "99%",
          label: "Satisfaction Rate",
        },
        {
          value: "1.2M",
          label: "Active Community",
        },
        {
          value: "24/7",
          label: "Global Engagement",
        },
      ]}
      title="What People Say About Amr"
      description="Hear directly from those who have been inspired and impacted by Amr's work and presence."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "How can I collaborate with Amr?",
          content: "For collaboration inquiries, please reach out through the contact form below or email us directly. We welcome exciting opportunities with aligned brands and individuals.",
        },
        {
          id: "faq2",
          title: "What kind of content does Amr create?",
          content: "Amr creates diverse content spanning luxury lifestyle, automotive insights, personal development, and travel experiences, always with a focus on high quality and authenticity.",
        },
        {
          id: "faq3",
          title: "Where can I follow Amr's journey?",
          content: "You can follow Amr on all major social media platforms. Links are available in the footer section of this website. Stay tuned for daily updates and exclusive content.",
        },
        {
          id: "faq4",
          title: "Does Amr offer mentorship or coaching?",
          content: "While Amr currently focuses on content creation and brand partnerships, special mentorship opportunities may arise. Please contact us to express your interest.",
        },
        {
          id: "faq5",
          title: "How can I provide feedback or support?",
          content: "We highly value community feedback and support. Feel free to use the contact form or engage with Amr on his social media channels.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about Amr's work, collaborations, and content."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Connect"
      title="Get in Touch with Amr"
      description="Have a question, collaboration idea, or just want to say hello? Reach out directly. We'd love to hear from you."
      imageSrc="http://img.b2bpic.net/free-photo/glass-cups-composition_52683-103094.jpg"
      imageAlt="Abstract futuristic background"
      mediaAnimation="opacity"
      inputPlaceholder="Enter your email"
      buttonText="Send Message"
      termsText="By submitting, you agree to our privacy policy and terms of service."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="AMR"
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Picks",
              href: "#products",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com/amr",
            },
            {
              label: "YouTube",
              href: "https://youtube.com/amr",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 AMR. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
