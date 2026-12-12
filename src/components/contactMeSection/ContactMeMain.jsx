import ContactMeLeft from "./ContactMeLeft";
import ContactMeRight from "./ContactMeRight";

const ContactMeMain = () => {
  return (
    <div
      id="contact"
      className="mx-auto mt-20 w-full max-w-[1200px] min-w-0 px-4 sm:mt-24"
    >
      <h2 className="mb-6 text-center text-3xl text-cyan sm:mb-8 sm:text-4xl md:mb-10 md:text-5xl lg:text-6xl">
        Contact Me
      </h2>
      <div className="flex min-w-0 flex-col justify-between gap-8 rounded-2xl bg-brown p-4 sm:gap-10 sm:p-8 lg:flex-row lg:items-start lg:gap-12">
        <ContactMeLeft />
        <ContactMeRight />
      </div>
    </div>
  );
};

export default ContactMeMain;
