import { Metadata } from "next";
import Banner from "./components/home/hero";
import Work from "./components/home/work";
import Features from "./components/home/features";
import ContactForm from "./components/ContactForm";

export const metadata: Metadata = {
  title: "GE Healthcare ",
};

export default function Home() {
  return (
    <main>
      <Banner/>
      <Work />
      <Features />
      <ContactForm />
    </main>
  );
}
