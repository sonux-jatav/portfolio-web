import {
  formatJobDate,
  getDeadlineStatus,
  isRecentlyPosted,
} from "./jobListingUtils";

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
  const applicationUrl = job.applyUrl || job.applicationUrl;
  const deadline = getDeadlineStatus(job.deadline, job.applicationsOpen);
  const canApply =
    hasValidApplicationUrl(applicationUrl) && !deadline.isClosed;
  const companyInitial = job.company?.trim().charAt(0).toUpperCase();
  const badges = [
    job.location && /\bremote\b/i.test(job.location) ? "Remote" : null,
    job.type && /internship/i.test(job.type) ? "Internship" : null,
    isRecentlyPosted(job.postedAt) ? "New" : null,
    deadline.isClosingSoon ? "Closing soon" : null,
  ].filter(Boolean);

  return (
    <article className="flex h-full min-w-0 flex-col rounded-xl border border-cyan-900/80 bg-black/70 p-5 transition-colors duration-200 hover:border-cyan-700 sm:p-6">
      <div className="mb-5 flex min-w-0 items-start gap-4">
        {job.companyLogo ? (
          <img
            src={job.companyLogo}
            alt={`${job.company} logo`}
            className="h-12 w-12 shrink-0 rounded-lg border border-white/10 bg-white object-contain p-1"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-cyan-800 bg-cyan-950 text-lg font-bold text-cyan-200"
          >
            {companyInitial || "?"}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p className="break-words text-lg font-semibold leading-snug text-cyan-200">
            {job.company || "Company not specified"}
          </p>
          <h2 className="mt-1 break-words text-xl font-bold leading-snug text-white sm:text-2xl">
            {job.title || "Role not specified"}
          </h2>
        </div>
        {job.isDemo && (
          <span className="shrink-0 rounded-full border border-orange-300/60 px-2.5 py-1 text-xs font-semibold text-orange-200">
            Demo listing
          </span>
        )}
      </div>

      {badges.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-2" aria-label="Job highlights">
          {badges.map((badge) => (
            <li
              key={badge}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                badge === "Closing soon"
                  ? "border-orange-300/60 bg-orange-950/40 text-orange-200"
                  : "border-cyan-800 bg-cyan-950/50 text-cyan-100"
              }`}
            >
              {badge}
            </li>
          ))}
        </ul>
      )}

      <p className="mb-5 flex-1 break-words leading-relaxed text-gray-300">
        {job.description || "No description provided."}
      </p>

      <dl className="mb-5 grid min-w-0 grid-cols-1 gap-3 border-y border-white/10 py-4 text-sm sm:grid-cols-2">
        {[
          ["Location", job.location],
          ["Job type", job.type],
          ["Experience / eligibility", job.eligibility || job.experience],
          ["Application deadline", deadline.label],
        ].map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs font-medium uppercase text-gray-400">{label}</dt>
            <dd className="mt-1 break-words text-gray-100">
              {label === "Application deadline" && deadline.isClosed
                ? "Application closed"
                : value || "Not specified"}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto">
        {canApply ? (
          <a
            href={applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-orange-300 bg-orange-300 px-5 font-semibold text-gray-950 transition-colors hover:border-cyan-300 hover:bg-cyan-300 active:border-cyan-400 active:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200 sm:w-auto"
          >
            Apply Now
          </a>
        ) : (
          <button
            type="button"
            disabled
            title={deadline.isClosed ? "The application deadline has passed." : "No application link is available for this listing."}
            className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-lg border border-gray-600 bg-gray-800 px-5 font-semibold text-gray-200 opacity-80 sm:w-auto"
          >
            {deadline.isClosed ? "Application Closed" : "Apply Now"}
          </button>
        )}
        {!canApply && (
          <p className="mt-2 text-xs text-gray-400">
            {deadline.isClosed
              ? "This application is no longer accepting submissions."
              : "An application link is not available for this listing."}
          </p>
        )}
      </div>
    </article>
  );
};

export default JobCard;