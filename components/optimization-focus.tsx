"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Clock, DollarSign, Award } from "lucide-react"

export function OptimizationFocus() {
  const optimizations = [
    {
      icon: DollarSign,
      title: "Budget Optimization",
      description: "Strategic cost management and resource allocation to maximize investment efficiency.",
      metric: "15-20%",
      metricLabel: "Cost Savings",
    },
    {
      icon: Clock,
      title: "Time Management",
      description: "Streamlined processes and proactive planning to ensure on-time project delivery.",
      metric: "30%",
      metricLabel: "Faster Delivery",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Rigorous quality control and premium material selection for lasting value.",
      metric: "100%",
      metricLabel: "Quality Standards",
    },
  ]

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Budget, Time & Quality Optimization
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our three-pillar approach ensures maximum investment value through strategic optimization
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {optimizations.map((item, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{item.description}</p>
                <div className="border-t pt-4">
                  <div className="text-2xl font-bold text-primary">{item.metric}</div>
                  <div className="text-sm text-muted-foreground">{item.metricLabel}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
