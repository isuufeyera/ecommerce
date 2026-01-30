import Image from "next/image"
import { Users, Target, Award, Globe } from "lucide-react"

const stats = [
  { label: "Happy Customers", value: "50K+" },
  { label: "Products Sold", value: "200K+" },
  { label: "Trusted Sellers", value: "1,000+" },
  { label: "Countries", value: "50+" },
]

const values = [
  {
    icon: Users,
    title: "Customer First",
    description: "We prioritize our customers' needs and satisfaction above all else.",
  },
  {
    icon: Target,
    title: "Quality Products",
    description: "Every product is carefully curated to meet our high standards.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for excellence in everything we do.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Connecting buyers and sellers from around the world.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl text-balance">
                About ShopFlow
              </h1>
              <p className="text-lg text-muted-foreground text-pretty">
                We're on a mission to make premium shopping accessible to everyone. 
                Founded in 2020, ShopFlow has grown from a small startup to a global 
                e-commerce platform connecting millions of buyers with trusted sellers worldwide.
              </p>
              <p className="text-muted-foreground text-pretty">
                Our platform empowers entrepreneurs to build their businesses while 
                providing customers with an unparalleled shopping experience. We believe 
                in the power of commerce to transform lives and communities.
              </p>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                alt="Our team"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold md:text-4xl">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Our Values</h2>
            <p className="mt-2 text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                ShopFlow began with a simple idea: make online shopping easier and more 
                accessible for everyone. What started as a small project between friends 
                has grown into a thriving marketplace that serves customers worldwide.
              </p>
              <p>
                Today, we're proud to work with thousands of sellers who share our 
                commitment to quality and customer satisfaction. Together, we're building 
                the future of e-commerce, one order at a time.
              </p>
              <p>
                Thank you for being part of our journey. We're just getting started, 
                and we can't wait to see where we go next.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
