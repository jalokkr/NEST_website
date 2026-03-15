import fs from "fs"
import path from "path"
import NEMapClient from "@/components/NEMapClient"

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
    <main className="container mx-auto py-12 px-4">
      <div className="mb-8 space-y-3">
        <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">North East India</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">Discover the eight sister states - a tapestry of diverse tribes, ancient traditions, vibrant festivals, and rich cultural heritage that makes North East India truly unique.</p>
      </div>
      <NEMapClient svg={svg} />
    </main>
  )
}
