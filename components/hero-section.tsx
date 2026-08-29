import { Clover, ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[680px] w-full overflow-hidden p-0 sm:min-h-[760px]">
      <img src="/images/hero-composite.png" alt="" aria-hidden="true" className="absolute inset-0 -z-20 block h-full w-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-background/90 via-background/45 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-background/45 via-transparent to-primary/10" />
      <Clover aria-hidden="true" className="absolute right-8 top-10 h-8 w-8 animate-float-soft text-primary/70 sm:right-20 sm:top-20" />
      <Clover aria-hidden="true" className="absolute bottom-24 left-8 h-6 w-6 animate-float-slow text-gold/80 sm:left-20" />

      <div className="mx-auto flex min-h-[680px] w-full max-w-6xl items-center px-4 py-10 sm:min-h-[760px] sm:px-8 sm:py-14">
        <div className="max-w-xl text-left">
          <p className="text-sm font-bold tracking-[0.24em] text-primary">SINDY BNK48 · รุ่นที่ 5</p>
          <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.05] text-royal sm:text-7xl lg:text-8xl">
            Sindy <span className="text-primary">BNK48</span>
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-foreground/75 sm:text-xl">
            ยินดีต้อนรับสู่โลกแห่งเสียงเพลงและรอยยิ้มของซินดี้ มาร่วมส่งกำลังใจให้ดาวเด่น BNK48 รุ่นที่ 5 ในทุกก้าวไปด้วยกัน
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#election" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-xl shadow-primary/30 transition hover:-translate-y-0.5">
              <Clover className="h-5 w-5" aria-hidden="true" /> ส่งกำลังใจให้ซินดี้
            </a>
            <a href="#profile" className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/70 px-7 py-3.5 font-bold text-primary shadow-lg backdrop-blur-md transition hover:-translate-y-0.5">
              รู้จักซินดี้ <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
