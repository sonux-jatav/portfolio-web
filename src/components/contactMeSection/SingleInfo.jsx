const SingleInfo = ({ text, Image }) => {
  return (
    <div className="flex w-full min-w-0 items-center gap-3">
      <div className="shrink-0 rounded-full bg-lightBrown p-3 text-orange shadow-md">
        <Image aria-hidden="true" className="text-2xl" />
      </div>
      <p className="min-w-0 break-all text-base leading-relaxed sm:text-lg">{text}</p>
    </div>
  );
};

export default SingleInfo;
