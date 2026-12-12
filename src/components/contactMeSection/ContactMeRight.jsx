import ContactInfo from "./ContactInfo";
import ContactSocial from "./ContactSocial";

const ContactMeRight = () => {
  return (
    <div className="mx-auto flex w-full min-w-0 max-w-[400px] flex-col items-center justify-center gap-6 sm:gap-8 lg:shrink-0">
      <img
        src="/portfolio-web/images/email-image.png"
        alt="email image"
        className="h-auto w-[min(200px,70vw)] sm:w-[250px] md:w-[300px] lg:w-[min(350px,34vw)]"
      />
      <ContactInfo />
      <ContactSocial />
    </div>
  );
};

export default ContactMeRight;
