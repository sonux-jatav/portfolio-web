import ContactForm from "./ContactForm";
import ContactText from "./ContactText";

const ContactMeLeft = () => {
  return (
    <div className="mx-auto flex w-full min-w-0 max-w-[700px] flex-col gap-6 sm:gap-8 lg:flex-1">
      <ContactText />
      <ContactForm />
    </div>
  );
};

export default ContactMeLeft;
