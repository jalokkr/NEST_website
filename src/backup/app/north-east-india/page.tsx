import fs from "fs"
import path from "path"
import NEMapClient from "@/components/NEMapClient"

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
      <h1 className="text-4xl font-bold mb-8">North East India — Interactive Map</h1>
      <NEMapClient svg={svg} />
    </main>
  )
}
