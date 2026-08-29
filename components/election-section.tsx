import { Clover, Vote, MessageCircle, Coins, ExternalLink } from "lucide-react"

const campaigns = [
  { image: "/images/donation-campaign-1.png", title: "โดเนทสมทบทุนโหวต", description: "ร่วมสนับสนุนงบโหวตเพื่อผลักดันซินดี้สู่ Kami7", label: "วางภาพรายละเอียดแคมเปญที่นี่" },
  { image: "/images/donation-campaign-2.png", title: "โปรเจกต์ป้ายซัพพอร์ต", description: "สมทบทุนจัดทำสื่อและโปรเจกต์ส่งกำลังใจในช่วงเลือกตั้ง", label: "วางภาพแบนเนอร์โปรเจกต์ที่นี่" },
  { image: "/images/donation-campaign-3.png", title: "ของขวัญและกำลังใจ", description: "ร่วมเป็นส่วนหนึ่งของกิจกรรมส่งมอบกำลังใจให้ซินดี้", label: "วางภาพกิจกรรมที่นี่" },
]

export function ElectionSection() {
  return (
    <section id="election" className="scroll-mt-16 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-gold/30 bg-royal px-6 py-12 shadow-2xl shadow-royal/40 sm:px-12 sm:py-16">
          <Clover aria-hidden="true" className="absolute right-10 top-10 h-8 w-8 animate-float-soft text-gold/70" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-4 py-1.5 text-sm font-semibold text-gold"><Clover className="h-4 w-4" aria-hidden="true" /> งานเลือกตั้งเซ็มบัตสึ</span>
              <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-balance text-royal-foreground sm:text-5xl">ทุกคะแนนพาซินดี้ <span className="bg-gradient-to-r from-gold via-petal to-gold bg-clip-text text-transparent text-shimmer">สู่Kami7</span></h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-royal-foreground/80 lg:mx-0">มารวมพลังแฟนคลับและสนับสนุนซินดี้ในโปรเจกต์เลือกตั้งครั้งสำคัญ เพื่อพาเธอก้าวสู่ Kami7 ไปด้วยกัน</p>
              <div className="mt-7 rounded-3xl border border-white/15 bg-white/10 p-5 text-left backdrop-blur-md">
                <p className="text-xs font-bold tracking-[0.2em] text-gold">รายละเอียดโปรเจกต์</p>
                <p className="mt-3 text-sm leading-relaxed text-royal-foreground/80">กองทุนแฟนคลับสำหรับการโหวต สื่อประชาสัมพันธ์ และกิจกรรมซัพพอร์ต โดยจะสรุปยอดและการใช้งานอย่างโปร่งใส</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-dashed border-gold/50 bg-white/10 p-3 text-center"><div className="flex aspect-[1.8/1] items-center justify-center rounded-xl border border-gold/30 bg-royal/40 text-xs font-semibold text-gold">พื้นที่สำหรับ PromptPay QR Code</div><p className="mt-2 text-xs text-royal-foreground/70">วางรูป QR Code ที่นี่</p></div>
                  <div className="rounded-2xl border border-dashed border-gold/50 bg-white/10 p-3 text-center"><div className="flex aspect-[1.8/1] items-center justify-center rounded-xl border border-gold/30 bg-royal/40 text-xs font-semibold text-gold">Line OpenChat QR Code / Join Link</div><p className="mt-2 text-xs text-royal-foreground/70">วางรูป QR Code หรือลิงก์เข้ากลุ่มที่นี่</p></div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2"><a href="#donation-campaigns" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold px-4 py-3 text-sm font-bold text-royal"><Coins className="h-4 w-4" aria-hidden="true" /> ช่องทางการโดเนท</a><a href="#openchat" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gold/50 bg-white/10 px-4 py-3 text-sm font-bold text-gold"><MessageCircle className="h-4 w-4" aria-hidden="true" /> เข้ากลุ่ม OpenChat</a></div>
              </div>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"><a href="#donation-campaigns" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-petal px-8 py-3.5 font-bold text-royal"><Vote className="h-5 w-5" aria-hidden="true" /> สนับสนุน / โหวต</a><span className="text-sm font-medium text-royal-foreground/70">ปิดโหวต มิถุนายน 2569</span></div>
            </div>
            <div className="flex justify-center"><div className="overflow-hidden rounded-[1.75rem] border-4 border-gold/40 shadow-2xl"><img src="/images/election-portrait.png" alt="ภาพซินดี้สำหรับงานเลือกตั้งเซ็มบัตสึ" className="h-auto w-64 object-cover sm:w-72" /></div></div>
          </div>
        </div>
        <div id="donation-campaigns" className="scroll-mt-20 py-16 sm:py-20"><div className="text-center"><p className="text-sm font-semibold tracking-[0.2em] text-primary">PROJECT DETAILS</p><h3 className="mt-3 flex items-center justify-center gap-2 font-serif text-3xl font-bold text-royal sm:text-4xl"><Clover className="h-7 w-7 text-primary" aria-hidden="true" />รายละเอียดกิจกรรมโดเนท</h3></div><div className="mt-10 grid gap-6 md:grid-cols-3">{campaigns.map((campaign) => <article key={campaign.title} className="overflow-hidden rounded-[1.75rem] border border-white/70 bg-card/70 shadow-lg backdrop-blur-md"><div className="relative aspect-[4/3] overflow-hidden border-b border-dashed border-primary/30 bg-secondary/40"><img src={campaign.image} alt="" aria-hidden="true" className="h-full w-full object-cover opacity-20" /><span className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm font-semibold text-primary">{campaign.label}</span></div><div className="p-5"><h4 className="font-serif text-xl font-bold text-royal">{campaign.title}</h4><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{campaign.description}</p><a href="#" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"><Clover className="h-4 w-4" aria-hidden="true" />อ่านรายละเอียด<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></a></div></article>)}</div></div>
      </div>
    </section>
  )
}
