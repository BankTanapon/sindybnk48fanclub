import { User, Cake, Users, MapPin } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type ProfileItem = {
  icon: LucideIcon
  label: string
  value: string
}

const items: ProfileItem[] = [
  { icon: User, label: "ชื่อจริง", value: "กฤชญา อุดมบุณดี" },
  { icon: Cake, label: "วันเกิด", value: "3 เมษายน 2552" },
  { icon: Users, label: "วง", value: "BNK48 · รุ่นที่ 5" },
  { icon: MapPin, label: "ชื่อเล่น", value: "ซินดี้" },
]

export function ProfileSection() {
  return (
    <section id="profile" className="scroll-mt-16 px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            ทำความรู้จักซินดี้
          </p>
          <h2 className="mt-3 font-serif text-4xl font-bold text-balance text-royal sm:text-5xl">
            ประวัติส่วนตัว
          </h2>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-white/60 bg-white/50 p-6 shadow-xl shadow-primary/10 backdrop-blur-xl sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-petal/50 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-lilac/50 blur-3xl"
          />

          <div className="relative grid gap-4 sm:grid-cols-2">
            {items.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-white/70 bg-white/70 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-petal-foreground text-primary-foreground shadow-md shadow-primary/30">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                  <p className="truncate text-lg font-semibold text-foreground">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
