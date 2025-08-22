"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Building2, FileCheck, Users, Cog, CheckCircle } from "lucide-react"

export function ManagementProcess() {
  const phases = [
    {
      icon: Building2,
      phase: "Phase 1",
      title: "Structure & Planning",
      description: "Establish optimal company structure, financial framework, and comprehensive project planning.",
      duration: "2-4 weeks",
    },
    {
      icon: FileCheck,
      phase: "Phase 2",
      title: "Permits & Approvals",
      description: "Navigate zoning requirements, secure all necessary permits and regulatory approvals.",
      duration: "6-12 weeks",
    },
    {
      icon: Users,
      phase: "Phase 3",
      title: "Team Assembly",
      description: "Select and coordinate architects, contractors, and specialized solution partners.",
      duration: "2-3 weeks",
    },
    {
      icon: Cog,
      phase: "Phase 4",
      title: "Implementation",
      description: "Execute project with continuous coordination, monitoring, and quality control.",
      duration: "Ongoing",
    },
    {
      icon: CheckCircle,
      phase: "Phase 5",
      title: "Delivery & Optimization",
      description: "Final delivery with comprehensive optimization review and value maximization.",
      duration: "1-2 weeks",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Management Process</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A systematic approach to project management ensuring optimal outcomes at every stage
          </p>
        </div>

        <div className="space-y-8">
          {phases.map((phase, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-4 gap-6 items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <phase.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-primary font-medium">{phase.phase}</div>
                      <div className="font-semibold">{phase.title}</div>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-muted-foreground">{phase.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">Duration</div>
                    <div className="font-medium">{phase.duration}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
