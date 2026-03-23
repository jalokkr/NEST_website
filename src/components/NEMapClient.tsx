"use client"
import React, { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

type Props = { svg: string }

const stateInfo: Record<string, { name: string; content: string; culture: string; specialty: string }> = {
  "IN-AR": { 
    name: "Arunachal Pradesh", 
    content: "The 'Land of the Rising Sun' where India's dawn breaks first. Home to 26 major tribes including Adi, Nyishi, and Apatani, each with distinct languages and traditions.",
    culture: "Rich in Tibetan Buddhism, animistic traditions, and vibrant festivals like Losar and Solung. Famous for handwoven textiles and intricate cane and bamboo crafts.",
    specialty: "Thukpa, Momos, Apong (rice beer)"
  },
  "IN-AS": { 
    name: "Assam", 
    content: "The gateway to Northeast India, blessed by the mighty Brahmaputra. Land of one-horned rhinos, tea gardens, and the ancient Ahom kingdom's legacy.",
    culture: "Bihu festivals celebrate the Assamese agricultural calendar. Renowned for Assamese silk (Muga, Pat, Eri), traditional Sattriya dance, and Borgeet devotional music.",
    specialty: "Assam tea, Masor tenga, Pitha, Jolpan"
  },
  "IN-ML": { 
    name: "Meghalaya", 
    content: "The 'Abode of Clouds' receives the world's highest rainfall. Home to Khasi, Garo, and Jaintia tribes, famous for matrilineal society and living root bridges.",
    culture: "Wangala (100 Drums Festival) and Nongkrem dance showcase Garo and Khasi traditions. Known for intricate bamboo and cane work, and traditional Jainsem attire.",
    specialty: "Jadoh, Dohneiiong, Tungrymbai, Kwai (betel nut)"
  },
  "IN-MZ": { 
    name: "Mizoram", 
    content: "Land of the Mizos, meaning 'highlanders'. A state of rolling hills, where 87% of the population follows Christianity, blending with indigenous Mizo culture.",
    culture: "Cheraw (bamboo dance) is iconic. Known for vibrant Chapchar Kut and Pawl Kut festivals. Puanchei traditional dress features intricate patterns and bright colors.",
    specialty: "Bai, Vawksa rep, Sawhchiar, Zu (rice wine)"
  },
  "IN-NL": { 
    name: "Nagaland", 
    content: "Land of festivals with 16 major tribes including Angami, Ao, and Konyak. Each tribe has unique dialects, customs, and warrior traditions.",
    culture: "Hornbill Festival (December) unites all tribes. Famous for intricate shawls, each pattern telling tribal identity. Traditional Naga wrestling and folk songs preserve ancient heritage.",
    specialty: "Smoked pork, Axone, Anishi, Zutho (rice beer)"
  },
  "IN-MN": { 
    name: "Manipur", 
    content: "The 'Jewel of India' with Loktak Lake's floating phumdis. Birthplace of Manipuri dance and polo. Home to Meitei, Naga, and Kuki-Chin communities.",
    culture: "Lai Haraoba festival preserves pre-Hindu Meitei traditions. Renowned for Manipuri classical dance, Pung cholom (drum dance), and exquisite Moirang Phee textiles.",
    specialty: "Eromba, Singju, Chamthong, Iromba"
  },
  "IN-SK": { 
    name: "Sikkim", 
    content: "Himalayan kingdom turned state, guarded by Kanchenjunga. A harmonious blend of Nepali, Bhutia, and Lepcha cultures with strong Buddhist influence.",
    culture: "Losar, Saga Dawa, and Bumchu festivals mark the Buddhist calendar. Famous for Thangka paintings, monastery architecture, and traditional Lepcha script preservation.",
    specialty: "Gundruk, Sinki, Chhurpi, Tongba, Sel roti"
  },
  "IN-TR": { 
    name: "Tripura", 
    content: "Land of 19 indigenous tribes including Tripuri, Reang, and Jamatia. Rich history of Manikya dynasty with magnificent palaces and temples.",
    culture: "Garia Puja and Kharchi Puja celebrate tribal deities. Known for bamboo handicrafts, traditional Rignai dance, and intricate tribal jewelry.",
    specialty: "Mui borok, Gudok, Wahan mosdeng, Chakhwi"
  },
}

export default function NEMapClient({ svg }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    if (!containerRef.current) return
    containerRef.current.innerHTML = svg

    const svgEl = containerRef.current.querySelector("svg")
    if (!svgEl) return

    const paths = svgEl.querySelectorAll<SVGElement>("path[id], g[id], polygon[id], circle[id]")
    paths.forEach((el) => {
      el.style.cursor = "pointer"
      el.style.transition = "all 0.3s ease"
      const id = el.id
      const onClick = () => setSelected(id || null)
      el.addEventListener("click", onClick)
      ;(el as any).__ne_onclick = onClick
    })

    return () => {
      paths.forEach((el) => {
        const handler = (el as any).__ne_onclick
        if (handler) el.removeEventListener("click", handler)
      })
    }
  }, [svg])

  useEffect(() => {
    const svgEl = containerRef.current?.querySelector("svg")
    if (!svgEl) return
    const paths = svgEl.querySelectorAll<SVGElement>("path[id], g[id], polygon[id], circle[id]")
    paths.forEach((el) => {
      if (!el.id) return
      if (selected && el.id === selected) {
        el.style.stroke = "#d97706"
        el.style.strokeWidth = "3px"
        el.style.filter = "brightness(1.3) saturate(1.2)"
      } else {
        el.style.stroke = "#78350f"
        el.style.strokeWidth = "1px"
        el.style.filter = "brightness(1)"
      }
    })
  }, [selected])

  const info = selected ? stateInfo[selected] : null

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      <div
        ref={containerRef}
        className="w-full lg:w-2/3 max-w-3xl rounded-xl border border-amber-200/60 bg-gradient-to-br from-amber-50 to-orange-50 p-6 shadow-lg transition-shadow duration-300 hover:shadow-xl"
      />
      <Card className="w-full lg:w-1/3 min-w-[300px] bg-gradient-to-br from-card to-amber-50/30 border-2 border-primary/20 lift-card">
        <CardHeader className="space-y-3">
          <CardTitle className="text-2xl text-primary">{info ? info.name : "Explore North East India"}</CardTitle>
          {info ? (
            <Badge className="w-fit bg-secondary text-secondary-foreground">Cultural Heritage</Badge>
          ) : (
            <Badge variant="outline" className="w-fit">Select a state to view details</Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          {info ? (
            <>
              <div>
                <h4 className="font-semibold text-sm text-primary mb-2">About</h4>
                <p className="text-sm leading-relaxed">{info.content}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm text-primary mb-2">Culture & Traditions</h4>
                <p className="text-sm leading-relaxed">{info.culture}</p>
              </div>
              <div>
                <h4 className="font-semibold text-sm text-primary mb-2">Traditional Cuisine</h4>
                <p className="text-sm leading-relaxed italic">{info.specialty}</p>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <p className="text-sm leading-relaxed">Click any state on the map to discover its rich cultural heritage, traditions, and unique identity.</p>
              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">North East India comprises eight states, each with distinct tribal communities, languages, festivals, and culinary traditions that have been preserved for centuries.</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
