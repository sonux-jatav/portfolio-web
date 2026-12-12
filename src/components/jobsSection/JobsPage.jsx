import { useState } from "react";
import { LuArrowLeft, LuSearch } from "react-icons/lu";
import JobCard from "./JobCard";
import { jobListings } from "../../data/jobs";
import { parseJobDate } from "./jobListingUtils";

const getOptions = (key) =>
  [...new Set(jobListings.map((job) => job?.[key]).filter(Boolean))].sort();

const getExperienceOptions = () =>
  [...
    new Set(
      jobListings
        .map((job) => job?.eligibility || job?.experience)
        .filter(Boolean)
    ),
  ].sort();

const JobsPage = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");
  const [type, setType] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const listingsAreValid = Array.isArray(jobListings);
  const query = search.trim().toLowerCase();

  const filteredJobs = listingsAreValid
    ? jobListings.filter((job) => {
        const matchesSearch = `${job.title || ""} ${job.company || ""}`
          .toLowerCase()
          .includes(query);
        return (
          matchesSearch &&
          (!location || job.location === location) &&
          (!experience || (job.eligibility || job.experience) === experience) &&
          (!type || job.type === type)
        );
      }).sort((first, second) => {
        if (sortBy === "deadline") {
          const firstDeadline = parseJobDate(first.deadline) ?? Infinity;
          const secondDeadline = parseJobDate(second.deadline) ?? Infinity;
          return firstDeadline - secondDeadline;
        }

        const firstPosted = parseJobDate(first.postedAt) ?? 0;
        const secondPosted = parseJobDate(second.postedAt) ?? 0;
        return secondPosted - firstPosted;
      })
    : [];

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setExperience("");
    setType("");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-black to-cyan-950 px-4 py-8 text-white sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <a
          href="#/"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-800 px-4 py-2 text-sm font-medium text-cyan-100 transition-colors hover:border-orange hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
        >
          <LuArrowLeft aria-hidden="true" />
          Back to Portfolio
        </a>

        <header className="mb-9 mt-10 max-w-3xl sm:mb-12 sm:mt-14">
          <p className="mb-3 text-sm font-semibold uppercase text-orange">
            Career board
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Latest Job Openings</h1>
          <p className="mt-4 leading-relaxed text-gray-300 sm:text-lg">
            Explore the latest job opportunities for freshers and experienced
            professionals.
          </p>
        </header>

        <section aria-label="Search and filter job openings">
          <div className="grid gap-4 border-y border-cyan-900 py-5 md:grid-cols-2 xl:grid-cols-4">
            <label className="block md:col-span-2 xl:col-span-1">
              <span className="mb-2 block text-sm font-medium text-gray-200">
                Search jobs
              </span>
              <span className="flex min-h-12 items-center gap-3 border border-gray-600 bg-black/60 px-4 focus-within:border-orange">
                <LuSearch aria-hidden="true" className="shrink-0 text-cyan-300" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Title or company"
                  className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-gray-500"
                />
              </span>
            </label>

            {[
              {
                label: "Location",
                value: location,
                onChange: setLocation,
                options: getOptions("location"),
              },
              {
                label: "Experience level",
                value: experience,
                onChange: setExperience,
                options: getExperienceOptions(),
              },
              {
                label: "Job type",
                value: type,
                onChange: setType,
                options: getOptions("type"),
              },
            ].map((filter) => (
              <label key={filter.label} className="block">
                <span className="mb-2 block text-sm font-medium text-gray-200">
                  {filter.label}
                </span>
                <select
                  value={filter.value}
                  onChange={(event) => filter.onChange(event.target.value)}
                  className="min-h-12 w-full border border-gray-600 bg-black/60 px-4 text-white outline-none focus:border-orange"
                >
                  <option value="">All {filter.label.toLowerCase()}s</option>
                  {filter.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            ))}

            <label className="block md:col-span-2 xl:col-span-1">
              <span className="mb-2 block text-sm font-medium text-gray-200">
                Sort by
              </span>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="min-h-12 w-full border border-gray-600 bg-black/60 px-4 text-white outline-none focus:border-orange"
              >
                <option value="newest">Newest</option>
                <option value="deadline">Upcoming deadline</option>
              </select>
            </label>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 py-5">
          <p className="text-sm text-gray-300" aria-live="polite">
            {listingsAreValid
              ? `${filteredJobs.length} ${filteredJobs.length === 1 ? "opening" : "openings"}`
              : "Job listings are temporarily unavailable."}
          </p>
          {(search || location || experience || type) && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-semibold text-cyan-300 underline underline-offset-4 hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
            >
              Clear filters
            </button>
          )}
        </div>

        {!listingsAreValid ? (
          <p role="alert" className="border border-orange/60 p-6 text-gray-200">
            We could not load job listings right now. Please try again later.
          </p>
        ) : filteredJobs.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="border border-cyan-900 bg-black/50 px-6 py-12 text-center">
            <h2 className="text-xl font-semibold">No matching jobs found</h2>
            <p className="mt-2 text-gray-300">
              Try a different search or remove one or more filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full border border-orange px-5 py-2 font-semibold transition-colors hover:bg-orange hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
            >
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default JobsPage;