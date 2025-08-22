"use client"

import { Card, CardContent } from "@/components/ui/card"

export function TeamSection() {
  const teamMembers = [
    {
      name: "Executive Team",
      role: "Leadership & Strategy",
      description: "Experienced professionals with deep knowledge of Hungarian and international markets.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Development Team",
      role: "Project Development",
      description: "Specialists in identifying off-market opportunities and managing complex developments.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Investment Team",
      role: "Client Relations",
      description: "Dedicated to serving our Turkish, Arab, and Hungarian investor partners.",
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experienced professionals dedicated to delivering exceptional investment opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="border-0 shadow-lg overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
