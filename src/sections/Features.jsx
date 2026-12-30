import { useState } from "react"
import { Link } from "react-router-dom"

const features = [
  {
    number: "01",
    title: "Live resume preview",
    description:
      "See your resume update instantly while you build it. No guessing and no constant refreshing.",
  },
  {
    number: "02",
    title: "Professional templates",
    description:
      "Choose from carefully designed layouts built to keep your experience clear and professional.",
  },
  {
    number: "03",
    title: "Easy customization",
    description:
      "Customize your resume without fighting complicated design tools or confusing settings.",
  },
  {
    number: "04",
    title: "Ready-to-use PDF",
    description:
      "Download a polished PDF that is ready to send to employers, recruiters, and clients.",
  },
]

const templates = [
  { name: "Aurora", tag: "Modern", header: "bg-teal-100", accent: "bg-slate-900" },
  { name: "Monarch", tag: "Executive", header: "bg-rose-950", accent: "bg-amber-200" },
  { name: "Nexus", tag: "Technology", header: "bg-blue-900", accent: "bg-blue-500" },
  { name: "Tech", tag: "ATS", header: "bg-slate-950", accent: "bg-cyan-400" },
]

function Features() {
  const [activeStep, setActiveStep] = useState("01")

  const statusText = {
    "01": { title: "Live View active", sub: "Updates as you type" },
    "02": { title: "4 templates ready", sub: "Switch layouts in 1 click" },
    "03": { title: "Easy customization", sub: "Colors, fonts & spacing" },
    "04": { title: "Recruiter ready", sub: "Export clean A4 PDF" },
  }

  return (
    <section
      id="features"
      className="
        scroll-mt-28
        relative
        isolate
        overflow-hidden
        bg-buildcv-background
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* =====================================================
          BACKGROUND DECORATION
      ====================================================== */}

      <div className="pointer-events-none absolute left-1/2 top-[-250px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-buildcv-violet/20 blur-3xl" />

      {/* Left Pink Glow */}
      <div className="pointer-events-none absolute left-[5%] top-[40%] h-40 w-40 rounded-full bg-buildcv-accent/15 blur-3xl" />

      {/* Right Violet Glow */}
      <div className="pointer-events-none absolute right-[5%] top-[25%] h-40 w-40 rounded-full bg-buildcv-violet/20 blur-3xl" />

      {/* Subtle grid */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.025]
          [background-image:linear-gradient(#111827_1px,transparent_1px),linear-gradient(90deg,#111827_1px,transparent_1px)]
          [background-size:64px_64px]
          [mask-image:linear-gradient(to_bottom,black,transparent_85%)]
        "
      />

      {/* =====================================================
          CONTAINER
      ====================================================== */}

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="mx-auto max-w-2xl text-center">
          {/* Badge */}
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-buildcv-violet/15
              bg-buildcv-violet-50
              px-3.5
              py-1.5
              text-xs
              font-bold
              uppercase
              tracking-[0.12em]
              text-buildcv-violet
              shadow-buildcv-xs
            "
          >
            <span
              className="
                h-1.5
                w-1.5
                rounded-full
                bg-buildcv-violet
                shadow-[0_0_10px_rgba(124,58,237,0.45)]
              "
            />
            Powerful Features
          </div>

          {/* Heading */}
          <h2
            className="
              mt-5
              font-display
              text-3xl
              font-extrabold
              leading-[1.1]
              tracking-tight
              text-buildcv-ink
              sm:text-4xl
              lg:text-5xl
            "
          >
            Everything you need to build
            <span
              className="
                block
                bg-gradient-to-r
                from-buildcv-violet
                via-buildcv-violet-500
                to-buildcv-accent
                bg-clip-text
                text-transparent
              "
            >
              a better resume.
            </span>
          </h2>

          {/* Description */}
          <p
            className="
              mx-auto
              mt-5
              max-w-xl
              text-base
              leading-7
              text-buildcv-text-secondary
              sm:text-lg
              sm:leading-8
            "
          >
            BuildCV gives you everything you need to create, customize, preview,
            and download a professional resume without unnecessary complexity.
          </p>
        </div>

        {/* =====================================================
            MAIN CONTENT
        ====================================================== */}

        <div
          className="
            mt-16
            grid
            items-center
            gap-14
            lg:mt-20
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-20
          "
        >
          {/* =====================================================
              BUILDER MOCKUP (DYNAMIC BY HOVERED STEP)
          ====================================================== */}

          <div className="relative">
            {/* Main glow */}
            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-[360px]
                w-[360px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-buildcv-violet/10
                blur-[100px]
                sm:h-[460px]
                sm:w-[460px]
              "
            />

            {/* Browser */}
            <div
              className="
                group
                relative
                overflow-hidden
                rounded-buildcv-2xl
                border
                border-buildcv-border
                bg-white
                shadow-buildcv-xl
                transition-all
                duration-500
                hover:-translate-y-1
                hover:shadow-[0_30px_80px_rgba(15,23,42,0.16)]
              "
            >
              {/* Browser Header */}
              <div
                className="
                  flex
                  h-12
                  items-center
                  justify-between
                  border-b
                  border-buildcv-border
                  bg-white
                  px-4
                  sm:px-5
                "
              >
                {/* Browser dots */}
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                </div>

                {/* URL */}
                <div
                  className="
                    hidden
                    rounded-full
                    border
                    border-buildcv-border
                    bg-buildcv-background
                    px-5
                    py-1.5
                    text-[10px]
                    font-medium
                    text-buildcv-text-muted
                    sm:block
                  "
                >
                  {activeStep === "02"
                    ? "buildcv.app/templates"
                    : "buildcv.app/builder"}
                </div>

                <div className="w-12 text-right">
                  <span className="rounded-full bg-buildcv-violet-50 px-2 py-0.5 text-[9px] font-bold text-buildcv-violet">
                    {activeStep}
                  </span>
                </div>
              </div>

              {/* Builder Body */}
              <div
                className="
                  grid
                  min-h-[470px]
                  grid-cols-1
                  md:grid-cols-[0.8fr_1.2fr]
                "
              >
                {/* =================================================
                    SIDEBAR
                ================================================== */}

                <div
                  className="
                    hidden
                    border-r
                    border-buildcv-border
                    bg-buildcv-background
                    p-5
                    md:block
                  "
                >
                  {/* Logo */}
                  <div className="mb-7">
                    <div className="flex items-center gap-2">
                      <div
                        className="
                          flex
                          h-7
                          w-7
                          items-center
                          justify-center
                          rounded-buildcv-md
                          bg-gradient-to-br
                          from-buildcv-violet
                          to-buildcv-accent
                          text-[9px]
                          font-bold
                          text-white
                          shadow-buildcv-violet
                        "
                      >
                        B
                      </div>
                      <div className="h-2 w-16 rounded-full bg-buildcv-ink" />
                    </div>
                    <div className="mt-2 h-1.5 w-24 rounded-full bg-slate-200" />
                  </div>

                  {/* Navigation */}
                  <div className="space-y-2">
                    {[
                      "Personal Info",
                      "Experience",
                      "Education",
                      "Skills",
                      "Projects",
                    ].map((item, index) => (
                      <div
                        key={item}
                        className={`
                          flex
                          items-center
                          gap-2.5
                          rounded-buildcv-md
                          px-3
                          py-2.5
                          text-[10px]
                          font-medium
                          transition-all
                          duration-300
                          ${
                            index === 0
                              ? "bg-buildcv-violet-50 text-buildcv-violet shadow-sm"
                              : "text-buildcv-text-secondary"
                          }
                        `}
                      >
                        <span
                          className={`
                            flex
                            h-6
                            w-6
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            text-[9px]
                            font-bold
                            ${
                              index === 0
                                ? "bg-buildcv-violet text-white shadow-buildcv-violet"
                                : "border border-buildcv-border bg-white text-buildcv-text-muted"
                            }
                          `}
                        >
                          {index + 1}
                        </span>
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Progress */}
                  <div
                    className="
                      mt-8
                      rounded-buildcv-lg
                      border
                      border-buildcv-border
                      bg-white
                      p-4
                      shadow-buildcv-sm
                    "
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[9px] font-semibold text-buildcv-text-muted">
                        Resume progress
                      </span>
                      <span className="text-[9px] font-bold text-buildcv-violet">
                        {activeStep === "04" ? "100%" : "72%"}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`
                          h-full
                          rounded-full
                          bg-gradient-to-r
                          from-buildcv-violet
                          to-buildcv-accent
                          transition-all
                          duration-500
                          ${activeStep === "04" ? "w-full" : "w-[72%]"}
                        `}
                      />
                    </div>
                  </div>
                </div>

                {/* =================================================
                    DYNAMIC RIGHT PREVIEW PANE
                ================================================== */}

                <div
                  className="
                    relative
                    flex
                    items-center
                    justify-center
                    bg-gradient-to-br
                    from-slate-50
                    to-buildcv-violet-50/30
                    p-5
                    sm:p-8
                  "
                >
                  {/* STEP 01: Live View Button + Resume */}
                  {activeStep === "01" && (
                    <div className="relative w-full max-w-[340px]">
                      <div
                        className="
                          min-h-[400px]
                          rounded-xl
                          bg-white
                          p-5
                          shadow-buildcv-lg
                          ring-1
                          ring-slate-200
                          transition-all
                          duration-500
                        "
                      >
                        {/* Resume Header */}
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="h-3 w-28 rounded-full bg-buildcv-ink" />
                            <div className="mt-2 h-1.5 w-20 rounded-full bg-gradient-to-r from-buildcv-violet to-buildcv-accent" />
                          </div>
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-buildcv-violet-50 text-[8px] font-bold text-buildcv-violet ring-1 ring-buildcv-violet/10">
                            OC
                          </div>
                        </div>

                        <div className="my-5 h-px bg-slate-200" />

                        {/* Resume Sections */}
                        <div className="space-y-5">
                          <div>
                            <div className="mb-2 h-1.5 w-12 rounded-full bg-buildcv-violet" />
                            <div className="space-y-1.5">
                              <div className="h-1.5 w-full rounded-full bg-slate-100" />
                              <div className="h-1.5 w-[90%] rounded-full bg-slate-100" />
                              <div className="h-1.5 w-[75%] rounded-full bg-slate-100" />
                            </div>
                          </div>

                          <div>
                            <div className="mb-3 h-1.5 w-16 rounded-full bg-buildcv-violet" />
                            <div className="space-y-3">
                              {[1, 2].map((item) => (
                                <div key={item}>
                                  <div className="h-2 w-24 rounded-full bg-slate-800" />
                                  <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100" />
                                  <div className="mt-1.5 h-1.5 w-[80%] rounded-full bg-slate-100" />
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <div className="mb-2 h-1.5 w-12 rounded-full bg-buildcv-violet" />
                            <div className="flex flex-wrap gap-1.5">
                              {[1, 2, 3, 4].map((item) => (
                                <span
                                  key={item}
                                  className="h-4 w-12 rounded-full bg-buildcv-violet-50 ring-1 ring-buildcv-violet/10"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Live View Floating Button Overlay */}
                      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center justify-center gap-2">
                        <Link
                          to="/builder"
                          className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-buildcv-md
                            bg-gradient-to-r
                            from-buildcv-violet
                            to-buildcv-accent
                            px-5
                            py-2.5
                            text-xs
                            font-semibold
                            text-white
                            shadow-buildcv-violet
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:shadow-buildcv-xl
                          "
                        >
                          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                          Live View
                        </Link>
                        <span className="rounded-full border border-buildcv-border bg-white/95 px-3 py-1 text-[10px] font-medium text-buildcv-text-secondary shadow-sm backdrop-blur">
                          Full resume preview
                        </span>
                      </div>
                    </div>
                  )}

                  {/* STEP 02: Templates Grid */}
                  {activeStep === "02" && (
                    <div className="w-full max-w-[340px] space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-display text-sm font-bold text-buildcv-ink">
                            Choose a Template
                          </p>
                          <p className="text-[10px] text-buildcv-text-muted">
                            ATS-friendly, modern designs
                          </p>
                        </div>
                        <span className="rounded-full bg-buildcv-violet-50 px-2.5 py-1 text-[9px] font-bold text-buildcv-violet">
                          Templates
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {templates.map((tpl, idx) => (
                          <div
                            key={tpl.name}
                            className={`
                              overflow-hidden
                              rounded-xl
                              border
                              bg-white
                              p-2.5
                              shadow-sm
                              transition-all
                              duration-300
                              ${
                                idx === 2
                                  ? "border-buildcv-violet ring-2 ring-buildcv-violet/20"
                                  : "border-buildcv-border hover:border-buildcv-violet/40"
                              }
                            `}
                          >
                            <div className="mb-2 h-24 overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                              <div className={`h-7 w-full ${tpl.header} p-1.5`}>
                                <div className={`h-1.5 w-8 rounded-full ${tpl.accent}`} />
                              </div>
                              <div className="space-y-1.5 p-2">
                                <div className="h-1 w-full rounded-full bg-slate-200" />
                                <div className="h-1 w-4/5 rounded-full bg-slate-200" />
                                <div className="h-1 w-3/5 rounded-full bg-slate-200" />
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-[11px] font-bold text-buildcv-ink">
                                  {tpl.name}
                                </p>
                                <p className="text-[9px] text-buildcv-text-muted">
                                  {tpl.tag}
                                </p>
                              </div>
                              {idx === 2 && (
                                <span className="rounded bg-buildcv-violet px-1.5 py-0.5 text-[8px] font-bold text-white">
                                  Active
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* STEP 03: Easy Customization */}
                  {activeStep === "03" && (
                    <div className="w-full max-w-[340px] space-y-4">
                      <div className="rounded-xl border border-buildcv-border bg-white p-4 shadow-buildcv-lg">
                        <div className="mb-4 flex items-center justify-between">
                          <div>
                            <p className="font-display text-sm font-bold text-buildcv-ink">
                              Easy Customization
                            </p>
                            <p className="text-[10px] text-buildcv-text-muted">
                              Personalize your look in seconds
                            </p>
                          </div>
                          <span className="rounded-full bg-buildcv-violet-50 px-2.5 py-1 text-[9px] font-bold text-buildcv-violet">
                            Editor
                          </span>
                        </div>

                        {/* Color Swatches */}
                        <div className="mb-4">
                          <p className="mb-2 text-[10px] font-semibold text-buildcv-text-secondary">
                            Accent Color
                          </p>
                          <div className="flex items-center gap-2.5">
                            {[
                              "bg-buildcv-violet ring-2 ring-buildcv-violet/30 ring-offset-2",
                              "bg-buildcv-accent",
                              "bg-slate-900",
                              "bg-blue-600",
                              "bg-emerald-600",
                            ].map((color, i) => (
                              <span
                                key={i}
                                className={`h-6 w-6 rounded-full ${color}`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Font Selector */}
                        <div className="mb-4">
                          <p className="mb-2 text-[10px] font-semibold text-buildcv-text-secondary">
                            Typography
                          </p>
                          <div className="grid grid-cols-3 gap-2">
                            {["Modern", "Classic", "Tech"].map((font, i) => (
                              <div
                                key={font}
                                className={`rounded-lg border px-2 py-2 text-center text-[10px] font-semibold ${
                                  i === 0
                                    ? "border-buildcv-violet bg-buildcv-violet-50 text-buildcv-violet"
                                    : "border-buildcv-border bg-white text-buildcv-text-secondary"
                                }`}
                              >
                                {font}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Section Toggles */}
                        <div className="space-y-2.5">
                          <p className="text-[10px] font-semibold text-buildcv-text-secondary">
                            Visible Sections
                          </p>
                          {["Professional Summary", "Work Experience", "Projects"].map(
                            (label) => (
                              <div
                                key={label}
                                className="flex items-center justify-between rounded-lg border border-buildcv-border bg-buildcv-background px-3 py-2"
                              >
                                <span className="text-[10px] font-medium text-buildcv-ink">
                                  {label}
                                </span>
                                <span className="flex h-4 w-7 items-center justify-end rounded-full bg-buildcv-violet p-0.5">
                                  <span className="h-3 w-3 rounded-full bg-white" />
                                </span>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 04: Download PDF */}
                  {activeStep === "04" && (
                    <div className="w-full max-w-[340px]">
                      <div className="rounded-xl border border-buildcv-border bg-white p-6 text-center shadow-buildcv-lg">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-buildcv-violet-50 text-xl font-bold text-buildcv-violet ring-1 ring-buildcv-violet/15">
                          PDF
                        </div>

                        <h4 className="mt-4 font-display text-base font-bold text-buildcv-ink">
                          Your Resume is Ready!
                        </h4>
                        <p className="mt-1.5 text-[11px] leading-5 text-buildcv-text-secondary">
                          Formatted cleanly in A4 size and ready to send to
                          recruiters and employers.
                        </p>

                        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-medium text-buildcv-text-muted">
                          <span className="rounded-full border border-buildcv-border bg-buildcv-background px-2.5 py-1">
                            A4 Format
                          </span>
                          <span className="rounded-full border border-emerald-500/20 bg-emerald-50 px-2.5 py-1 text-emerald-600">
                            ATS Friendly
                          </span>
                        </div>

                        <Link
                          to="/builder"
                          className="
                            mt-6
                            inline-flex
                            w-full
                            items-center
                            justify-center
                            gap-2
                            rounded-buildcv-md
                            bg-gradient-to-r
                            from-buildcv-violet
                            to-buildcv-accent
                            px-5
                            py-3
                            text-xs
                            font-semibold
                            text-white
                            shadow-buildcv-violet
                            transition-all
                            duration-300
                            hover:-translate-y-0.5
                            hover:shadow-buildcv-xl
                          "
                        >
                          <span>↓</span>
                          Download PDF
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* =================================================
                FLOATING STATUS CARD
            ================================================== */}

            <div
              className="
                absolute
                -bottom-7
                -right-3
                z-20
                rounded-buildcv-xl
                border
                border-buildcv-border
                bg-white/95
                p-4
                shadow-buildcv-lg
                backdrop-blur-xl
                transition-all
                duration-500
                sm:-right-6
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-emerald-50
                    text-sm
                    font-bold
                    text-emerald-600
                    ring-1
                    ring-emerald-500/20
                  "
                >
                  ✓
                </div>

                <div>
                  <p className="text-xs font-bold text-buildcv-ink">
                    {statusText[activeStep].title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-buildcv-text-muted">
                    {statusText[activeStep].sub}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              FEATURE LIST
          ====================================================== */}

          <div>
            <div className="space-y-4">
              {features.map((feature) => {
                const isActive = activeStep === feature.number

                return (
                  <div
                    key={feature.number}
                    onMouseEnter={() => setActiveStep(feature.number)}
                    onFocus={() => setActiveStep(feature.number)}
                    className={`
                      group
                      relative
                      cursor-pointer
                      overflow-hidden
                      rounded-buildcv-xl
                      border
                      bg-white
                      p-5
                      transition-all
                      duration-500
                      hover:-translate-y-1.5
                      hover:border-buildcv-violet/25
                      hover:shadow-buildcv-lg
                      sm:p-6
                      ${
                        isActive
                          ? "-translate-y-1 border-buildcv-violet/30 shadow-buildcv-lg"
                          : "border-buildcv-border shadow-buildcv-sm"
                      }
                    `}
                  >
                    {/* Card glow */}
                    <div
                      className={`
                        pointer-events-none
                        absolute
                        -right-16
                        -top-16
                        h-36
                        w-36
                        rounded-full
                        bg-buildcv-violet/10
                        blur-3xl
                        transition-opacity
                        duration-500
                        ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
                      `}
                    />

                    <div className="relative flex gap-5">
                      {/* Number */}
                      <div
                        className={`
                          relative
                          flex
                          h-12
                          w-12
                          shrink-0
                          items-center
                          justify-center
                          rounded-buildcv-lg
                          border
                          font-display
                          text-xs
                          font-extrabold
                          shadow-sm
                          transition-all
                          duration-500
                          ${
                            isActive
                              ? "scale-110 border-buildcv-violet bg-gradient-to-br from-buildcv-violet to-buildcv-accent text-white shadow-buildcv-violet"
                              : "border-buildcv-violet/10 bg-buildcv-violet-50 text-buildcv-violet group-hover:scale-110 group-hover:border-buildcv-violet group-hover:bg-gradient-to-br group-hover:from-buildcv-violet group-hover:to-buildcv-accent group-hover:text-white group-hover:shadow-buildcv-violet"
                          }
                        `}
                      >
                        {feature.number}
                        <span
                          className={`
                            absolute
                            -right-1
                            -top-1
                            h-2.5
                            w-2.5
                            rounded-full
                            bg-buildcv-accent
                            transition-opacity
                            duration-300
                            ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
                          `}
                        />
                      </div>

                      {/* Content */}
                      <div className="min-w-0">
                        <h3
                          className={`
                            font-display
                            text-lg
                            font-bold
                            tracking-tight
                            transition-colors
                            duration-300
                            sm:text-xl
                            ${
                              isActive
                                ? "text-buildcv-violet"
                                : "text-buildcv-ink group-hover:text-buildcv-violet"
                            }
                          `}
                        >
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-buildcv-text-secondary sm:text-base">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* =================================================
                CTA
            ================================================== */}

            <Link
              to="/builder"
              className="
                group
                relative
                mt-8
                inline-flex
                items-center
                justify-center
                gap-2.5
                overflow-hidden
                rounded-buildcv-md
                bg-gradient-to-r
                from-buildcv-violet
                to-buildcv-accent
                px-6
                py-3.5
                text-sm
                font-semibold
                text-white
                shadow-buildcv-violet
                transition-all
                duration-500
                hover:-translate-y-1
                hover:shadow-buildcv-xl
              "
            >
              <span>Start building your resume</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
              <span
                className="
                  absolute
                  inset-0
                  -translate-x-full
                  bg-gradient-to-r
                  from-transparent
                  via-white/25
                  to-transparent
                  transition-transform
                  duration-700
                  group-hover:translate-x-full
                "
              />
            </Link>
          </div>
        </div>

        {/* =====================================================
            BOTTOM MICRO CTA
        ====================================================== */}

        <div className="mt-20 flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex items-center gap-2 text-xs font-semibold text-buildcv-text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Built for modern job seekers
          </div>
          <p className="max-w-md text-xs leading-5 text-buildcv-text-muted">
            Simple enough to use in minutes. Powerful enough to create a resume
            you are proud to send.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Features