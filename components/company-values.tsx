"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, TrendingUp, Globe } from "lucide-react"

export function CompanyValues() {
  const values = [
    {
      icon: Shield,
      title: "Trust & Transparency",
      description: "Building lasting relationships through honest communication and reliable service.",
    },
    {
      icon: Users,
      title: "Partnership Focus",
      description: "Collaborative approach with investors from Turkey, Arab region, and Hungary.",
    },
    {
      icon: TrendingUp,
      title: "Market Expertise",
      description: "Deep understanding of Budapest real estate market dynamics and opportunities.",
    },
    {
      icon: Globe,
      title: "International Reach",
      description: "Connecting global investors with premium Hungarian real estate opportunities.",
    },
  ]

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Values</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The principles that guide our investment approach and client relationships
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
