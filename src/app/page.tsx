"use client";

import { Phone, Linkedin, Users } from "lucide-react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import TextAbout from '@/components/sections/about/TextAbout';
import ProductCardFive from '@/components/sections/product/ProductCardFive';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import ContactForm from '@/components/form/ContactForm';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="medium"
      sizing="largeSizeMediumTitles"
      background="plain"
      cardStyle="layered-gradient"
      primaryButtonStyle="neon-glow-border"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Batut"
          navItems={[
            {"name":"Products","id":"product"},
            {"name":"About","id":"about"},
            {"name":"FAQ","id":"faq"},
            {"name":"Contact","id":"contact"}
          ]}
          button={{"text":"Shop Now","href":"#product"}}
        />
      </div>

      <div id="hero" data-section="hero" className="relative">
        <HeroSplitKpi
          title="Experience the Joy of Jumping"
          description="Premium trampolines built for safety, durability, and endless fun for the whole family"
          kpis={[
            {"value":"10+","label":"Years of Excellence"},
            {"value":"5000+","label":"Happy Families"},
            {"value":"99.8%","label":"Quality Guarantee"}
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766348568563-sa76rlx5.jpg"
          imageAlt="Family enjoying trampoline"
          imagePosition="right"
          buttons={[
            {"text":"Shop Trampolines","href":"#product"},
            {"text":"Learn More","href":"#about"}
          ]}
        />
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 bg-[var(--card)] text-[var(--foreground)] rounded-full shadow-xl border border-[var(--border)] backdrop-blur-md animate-in fade-in zoom-in duration-300 pointer-events-auto">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold border-2 border-[var(--card)]" title="User 1">A</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold border-2 border-[var(--card)]" title="User 2">B</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white text-xs font-bold border-2 border-[var(--card)]" title="User 3">C</div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold border-2 border-[var(--card)]" title="User 4">D</div>
          </div>
          <span className="font-semibold text-sm">1000+ Happy Clients</span>
          <button className="ml-2 px-3 py-1 bg-[var(--primary-cta)] text-[var(--secondary-cta)] rounded-full text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap">Join Us</button>
        </div>
      </div>

      <div id="team" data-section="team">
        <MetricCardThree
          title="Our team"
          description="more 3000+ people"
          metrics={[
            {"id":"1","icon":Users,"title":"Team Members","value":"3000+"}
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We craft the finest trampolines designed for endless joy, maximum safety, and lasting memories with your loved ones"
          useInvertedBackground="noInvert"
          buttons={[
            {"text":"Shop Now","href":"#product"}
          ]}
        />
      </div>

      <div id="product" data-section="product">
        <ProductCardFive
          title="Our Trampoline Collection"
          description="Choose from our selection of premium trampolines for every need and budget"
          products={[
            {
              "id":"1",
              "imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg",
              "imageAlt":"Family trampoline",
              "button":{"text":"Add to Cart","href":"#contact"}
            },
            {
              "id":"2",
              "imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766137145255-i5mln4iu.jpg",
              "imageAlt":"Professional trampoline",
              "button":{"text":"Add to Cart","href":"#contact"}
            },
            {
              "id":"3",
              "imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg",
              "imageAlt":"Mini trampoline",
              "button":{"text":"Add to Cart","href":"#contact"}
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <ContactForm
          title="5000+ people with us"
          description="Join thousands of families enjoying premium trampolines. Get special offers and updates."
          tag="Join Our Community"
          inputPlaceholder="Enter your email"
          buttonText="Continue"
          termsText="We respect your privacy. Unsubscribe at any time."
          centered={true}
          onSubmit={(email) => console.log('Email submitted:', email)}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardNine
          title="Why Choose Batut"
          description="Experience the difference quality and safety make"
          features={[
            {
              "id":1,
              "title":"Safety First",
              "description":"All our trampolines feature reinforced safety nets, padded edges, and weather-resistant materials to protect your family",
              "phoneOne":{"imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg"},
              "phoneTwo":{"imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg"}
            },
            {
              "id":2,
              "title":"Premium Quality",
              "description":"Built with highest-grade materials and rigorous testing to ensure durability and performance for years to come",
              "phoneOne":{"imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg"},
              "phoneTwo":{"imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg"}
            },
            {
              "id":3,
              "title":"Warranty Protection",
              "description":"Every purchase includes comprehensive warranty coverage and dedicated customer support for peace of mind",
              "phoneOne":{"imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg"},
              "phoneTwo":{"imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg"}
            }
          ]}
          showStepNumbers={true}
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Customers Say"
          description="Join thousands of families enjoying safe, quality trampolines"
          testimonials={[
            {
              "id":"1",
              "name":"Sarah Johnson",
              "handle":"@sarahfamily",
              "testimonial":"The best investment for our backyard! Kids love it and we feel completely safe with all the safety features. Highly recommend!",
              "rating":5,
              "imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140581190-ft9jvi9y.jpg"
            },
            {
              "id":"2",
              "name":"Michael Chen",
              "handle":"@mikec",
              "testimonial":"Excellent quality and amazing customer service. The trampoline arrived in perfect condition and setup was easy.",
              "rating":5,
              "imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140581190-ft9jvi9y.jpg"
            },
            {
              "id":"3",
              "name":"Emily Rodriguez",
              "handle":"@emilyactive",
              "testimonial":"Worth every penny. Sturdy, safe, and the kids use it every single day. Best purchase ever!",
              "rating":5,
              "imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766140581190-ft9jvi9y.jpg"
            },
            {
              "id":"4",
              "name":"David Thompson",
              "handle":"@dthompson",
              "testimonial":"Outstanding product. The warranty and support team made me feel confident in my purchase. Will buy again!",
              "rating":5,
              "imageSrc":"https://webuild-dev.s3.eu-north-1.amazonaws.com/gallery/uploaded-1766137145255-i5mln4iu.jpg"
            }
          ]}
          showRating={true}
          animationType="slide-up"
          containerStyle="default"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="seo-experts" data-section="seo-experts" className="py-20 px-8 md:px-20">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our SEO Experts</h2>
            <p className="text-lg opacity-75">Industry-leading professionals driving our growth</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col items-center text-center p-8 rounded-lg border border-opacity-20 border-current hover:shadow-lg transition-shadow">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mb-6">
                <span className="text-white text-2xl font-bold">AG</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Albert Geen</h3>
              <p className="text-base opacity-75 mb-6">SEO Strategy & Digital Marketing Expert</p>
              <a
                href="https://www.linkedin.com/in/albertgeen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium"
              >
                <Linkedin size={18} />
                Connect on LinkedIn
              </a>
            </div>
            <div className="flex flex-col items-center text-center p-8 rounded-lg border border-opacity-20 border-current hover:shadow-lg transition-shadow">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mb-6">
                <span className="text-white text-2xl font-bold">KL</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Kino Loren</h3>
              <p className="text-base opacity-75 mb-6">Technical SEO & Analytics Specialist</p>
              <a
                href="https://www.linkedin.com/in/kinoloren"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors font-medium"
              >
                <Linkedin size={18} />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about our trampolines"
          faqs={[
            {
              "id":"1",
              "title":"What age is suitable for trampolines?",
              "content":"Our trampolines are suitable for children ages 5 and up with adult supervision. We offer different sizes for different age groups. Always follow safety guidelines and use proper supervision."
            },
            {
              "id":"2",
              "title":"What warranty coverage do you provide?",
              "content":"All Batut trampolines come with a 10-year frame warranty, 5-year mat warranty, and 2-year safety net warranty. We stand behind our products and offer comprehensive protection."
            },
            {
              "id":"3",
              "title":"How long does installation take?",
              "content":"Most of our trampolines can be assembled in 2-4 hours with two people. We provide detailed instructions and video guides. Professional installation is also available."
            },
            {
              "id":"4",
              "title":"Are your trampolines weatherproof?",
              "content":"Yes, all our materials are weather-resistant. However, we recommend using a protective cover during harsh weather or off-season storage to extend the life of your trampoline."
            },
            {
              "id":"5",
              "title":"Do you offer delivery and setup?",
              "content":"Yes! We offer nationwide delivery and professional setup services. Choose your delivery option at checkout to have your trampoline installed by our expert team."
            },
            {
              "id":"6",
              "title":"What is your return policy?",
              "content":"We offer a 30-day satisfaction guarantee. If you're not completely happy with your purchase, we'll arrange a return or exchange at no extra cost."
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Get Started Today"
          ctaDescription="Ready to bring joy to your family? Contact us for orders, questions, or custom solutions"
          ctaButton={{"text":"Contact Us","href":"mailto:info@batut.com"}}
          ctaIcon={Phone}
          faqs={[
            {
              "id":"1",
              "title":"How do I place an order?",
              "content":"Browse our product collection, select your trampoline, and add to cart. Our checkout process is secure and simple. You can pay by credit card, debit, or bank transfer."
            },
            {
              "id":"2",
              "title":"What payment methods do you accept?",
              "content":"We accept all major credit cards, PayPal, and bank transfers. All transactions are encrypted and secure for your protection."
            },
            {
              "id":"3",
              "title":"Do you have a showroom?",
              "content":"Yes! Visit our showroom located at 123 Recreation Avenue to see our trampolines in person. Open Monday-Saturday 10am-6pm."
            },
            {
              "id":"4",
              "title":"How long is the delivery?",
              "content":"Standard delivery takes 5-7 business days. Express delivery is available for 2-3 business days. Track your order in real-time after shipment."
            }
          ]}
          useInvertedBackground="noInvert"
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Batut"
          columns={[
            {
              "title":"Products",
              "items":[
                {"label":"Family Trampolines","href":"#product"},
                {"label":"Professional Models","href":"#product"},
                {"label":"Accessories","href":"#product"}
              ]
            },
            {
              "title":"Company",
              "items":[
                {"label":"About Us","href":"#about"},
                {"label":"Contact","href":"#contact"},
                {"label":"FAQ","href":"#faq"}
              ]
            },
            {
              "title":"Support",
              "items":[
                {"label":"Warranty","href":"#faq"},
                {"label":"Installation Guide","href":"#faq"},
                {"label":"Safety Tips","href":"#faq"}
              ]
            },
            {
              "title":"Legal",
              "items":[
                {"label":"Privacy Policy","href":"/"},
                {"label":"Terms of Service","href":"/"},
                {"label":"Return Policy","href":"/"}
              ]
            }
          ]}
          copyrightText="© 2025 Batut Store. All rights reserved. Quality trampolines for happy families."
        />
      </div>
    </ThemeProvider>
  );
}