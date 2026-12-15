export default function ExperienceStats({ t }) {
  const exp = t.experienceStats;

  return (
    <section
      aria-labelledby="experience-stats-heading"
      className="border-b border-[#E5E0D8] bg-[#FAF8F5] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#141414]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8B6B43]" />
          <span>{exp.eyebrow}</span>
        </div>

        <h2
          id="experience-stats-heading"
          className="mx-auto mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl"
        >
          {exp.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-[#555555] sm:text-base">
          {exp.intro}
        </p>

        {/* 4 Clean Divided Stat Columns (Screenshot 3 style) */}
        <div className="mt-12 grid divide-y divide-[#E5E0D8] rounded-2xl border border-[#E5E0D8] bg-white py-6 shadow-xs sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {exp.stats.map((stat) => (
            <div key={stat.label} className="px-6 py-4">
              <p className="font-heading text-3xl font-bold text-[#141414] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#8B6B43]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-[#666666]">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Who We Serve Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          <span className="mr-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8B6B43]">
            {exp.industriesHeading}:
          </span>
          {exp.industries.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#E5E0D8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#333333] shadow-2xs"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
