import Navbar from "@/components/Navbar";
import TransindiaFooter from "@/components/Transindiafooter";
import ConsultationCTA from "@/components/about/ConsultationCTA";
import ContactFormSection from "@/components/contact-us/ContactFormSection";
import FaqSection from "@/components/contact-us/FaqSection";
import ContactHero from "@/components/contact-us/ContactHero";
import Preloader from "@/components/Preloader";
import ContactCards from "@/components/ContactCards";
import WhyChooseUs from "@/components/contact-us/WhyChooseUs";

export default function Home() {
  return (
    <div style={{ overflowX: "hidden", width: "100%" }}>

    <Navbar />
    <ContactHero />
     <WhyChooseUs/>
    <ContactFormSection/>
    <ContactCards/>
   

    <FaqSection/>
     <ConsultationCTA/>
     
     <TransindiaFooter />
    </div>
  );
}