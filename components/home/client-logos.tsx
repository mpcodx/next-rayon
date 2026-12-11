import Image from "next/image"

const platforms = [
  { name: "Amazon Web Services", logo: "/aws-cloud.svg" },
  { name: "Google Cloud Platform", logo: "/technologies/gcp.jpeg" },
  { name: "Microsoft Azure", logo: "/technologies/azure.png" },
  { name: "Next.js", logo: "/technologies/next.png" },
  { name: "React", logo: "/technologies/react.png" },
  { name: "Python", logo: "/technologies/python.png" },
  { name: "Docker", logo: "/technologies/docker.png" },
  { name: "Kubernetes", logo: "/technologies/kubernetes.png" },
]

export default function ClientLogos() {
  return (
    <section className="py-20 bg-slate-950/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1.5 text-sm text-cyan-200 mb-4">
            Engineering Ecosystem
          </div>
          <h2 className="text-3xl font-bold mb-4">
            Platforms & <span className="gradient-text">Cloud Technologies</span>
          </h2>
          <p className="text-xl text-gray-300/85 max-w-3xl mx-auto">
            Production systems built on proven cloud providers, modern web frameworks, and container infrastructure.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex space-x-12 py-8 logo-scroll-container animate-scroll"
            style={{
              willChange: "transform",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {[...platforms, ...platforms].map((platform, index) => (
              <div
                key={`${platform.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center gap-3 h-20 w-48 glass-card rounded-xl border border-white/15 px-4 py-3"
                style={{ willChange: "opacity, transform" }}
              >
                <Image
                  src={platform.logo}
                  alt={platform.name}
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                  loading="lazy"
                />
                <span className="text-sm font-medium text-gray-200 whitespace-nowrap">{platform.name}</span>
              </div>
            ))}
          </div>

          <div className="absolute top-0 left-0 h-full w-20 bg-gradient-to-r from-[#030712] to-transparent z-10" />
          <div className="absolute top-0 right-0 h-full w-20 bg-gradient-to-l from-[#030712] to-transparent z-10" />
        </div>
      </div>
    </section>
  )
}
