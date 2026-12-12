import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import SingleInfo from "./SingleInfo";

const ContactInfo = () => {
  return (
    <div className="mx-auto flex w-full max-w-[800px] min-w-0 flex-col items-start gap-4">
      <SingleInfo text="sonuj22661@gmail.com" Image={HiOutlineMail} />
      <SingleInfo text="+91 7999112389" Image={FiPhone} />
      <SingleInfo text="Jabalpur, MP." Image={IoLocationOutline} />
    </div>
  );
};

export default ContactInfo;
