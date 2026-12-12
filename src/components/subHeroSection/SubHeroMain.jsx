const SubHeroMain = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 border-y border-lightGrey bg-brown py-6 text-center text-lg uppercase text-lightGrey sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:py-7 sm:text-xl md:justify-around md:text-2xl xl:text-4xl">
      <p className="transition-transform duration-300 hover:scale-105">Fast Learner</p>
      <p className="transition-transform duration-300 hover:scale-105">Team Work</p>
      <p className="transition-transform duration-300 hover:scale-105">Innovative Thinker</p>
    </div>
  );
};

export default SubHeroMain;
