const hasValidApplicationUrl = (value) => {
  if (!value) return false;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

const JobCard = ({ job }) => {
  const canApply = hasValidApplicationUrl(job.applicationUrl);

  return (
    <article className="flex h-full flex-col border border-cyan-900 bg-black/70 p-6 shadow-lg shadow-black/20 sm:p-7">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-2 text-sm font-medium uppercase text-cyan-300">
            {job.company}
          </p>
          <h2 className="text-xl font-bold text-white sm:text-2xl">{job.title}</h2>
        </div>
        {job.isDemo && (
          <span className="shrink-0 border border-orange/70 px-2.5 py-1 text-xs font-semibold uppercase text-orange">
            Demo listing
          </span>
        )}
      </div>

      <dl className="mb-5 grid grid-cols-1 gap-x-5 gap-y-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-gray-400">Location</dt>
          <dd className="mt-1 text-gray-100">{job.location}</dd>
        </div>
        <div>
          <dt className="text-gray-400">Experience / eligibility</dt>
          <dd className="mt-1 text-gray-100">{job.experience}</dd>
        </div>
        <div>
          <dt className="text-gray-400">Job type</dt>
          <dd className="mt-1 text-gray-100">{job.type}</dd>
        </div>
        {job.deadline && (
          <div>
            <dt className="text-gray-400">Application deadline</dt>
            <dd className="mt-1 text-gray-100">{job.deadline}</dd>
          </div>
        )}
      </dl>

      <p className="mb-6 flex-1 leading-relaxed text-gray-300">{job.description}</p>

      <div>
        {canApply ? (
          <a
            href={job.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-orange px-5 font-semibold text-black transition-colors hover:bg-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
          >
            Apply Now
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Add a verified application URL to this listing to enable applications."
            className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-full border border-gray-600 px-5 font-semibold text-gray-400"
          >
            Apply Now
          </button>
        )}
        {!canApply && (
          <p className="mt-2 text-xs text-gray-400">
            Demo only. A verified application link is not available.
          </p>
        )}
      </div>
    </article>
  );
};

export default JobCard;