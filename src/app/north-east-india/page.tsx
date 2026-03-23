import fs from "fs"
import path from "path"
import { Compass, Landmark } from "lucide-react"
import NEMapClient from "@/components/NEMapClient"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: 'Interactive Map - North East India | NESTech Hub',
  description: 'Explore the eight sister states of North East India - their rich cultural heritage, tribal traditions, festivals, and unique identities.',
}

export default function Page() {
  const svgPath = path.join(process.cwd(), "north-east-india", "north-east-india-map.svg")
  let svg = ""
  try {
    svg = fs.readFileSync(svgPath, "utf8")
  } catch (e) {
    svg = `<svg><text x="10" y="20">Map not found</text></svg>`
  }

  return (
    <main className="bg-grid-fade">
      <div className="container pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="hero-glow relative overflow-hidden rounded-2xl border border-border/70 bg-background/90 p-8 shadow-sm backdrop-blur reveal-up">
          <Badge variant="outline" className="bg-background/80">
            <Landmark className="mr-1.5 h-3.5 w-3.5" />
            Cultural Atlas
          </Badge>
          <h1 className="mt-4 font-headline text-4xl font-bold text-primary md:text-5xl">North East India</h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Discover the eight sister states - a tapestry of diverse tribes, ancient traditions, vibrant festivals, and rich cultural heritage that makes North East India truly unique.
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-border/70 bg-background/90 p-4 text-sm text-muted-foreground reveal-up reveal-delay-1">
          <p className="inline-flex items-center gap-2 font-medium text-foreground">
            <Compass className="h-4 w-4 text-primary" />
            Explore tip
          </p>
          <p className="mt-1">Click each state on the map to compare culture, traditions, and local cuisine in the side panel.</p>
        </div>

        <div className="mt-8 reveal-up reveal-delay-2">
          <NEMapClient svg={svg} />
        </div>
      </div>
    </main>
  )
}
