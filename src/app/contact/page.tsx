import { Fragment } from "react/jsx-runtime";
import ContactForm from "./_components/ContactForm";
import Image from "next/image";
import Features from "./_components/Features";
import Footer from "./_components/Footer";

export default function Page() {
  return (
    <Fragment>
      <section className="grid grid-cols-2 gap-6 pt-18 pb-24">
        <div className="pr-24.5 pb-12">
          <Image
            src={"/contact-hero-image.png"}
            alt="contact us"
            width={850}
            height={425}
            className="w-full"
          />
        </div>
        <ContactForm />
      </section>
      <section>
        <Features />
      </section>
      <section>
        <Footer />
      </section>
    </Fragment>
  );
}
