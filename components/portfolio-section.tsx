import { Music, Camera, Clover } from "lucide-react"

type Card = { image: string; title: string; description: string; tag: string; icon: typeof Music }
const works: Card[] = [
  { image: "/images/activity-stage.png", title: "การแสดงบนเวที", description: "เปล่งประกายบนเวที BNK48 ด้วยการแสดงสดที่เต็มไปด้วยพลังและรอยยิ้ม", tag: "การแสดง", icon: Music },
  { image: "/images/activity-photoshoot.png", title: "แฟชั่นและแมกกาซีน", description: "ถ่ายทอดเสน่ห์ของซินดี้ผ่านแฟชั่นเซ็ตและบทสัมภาษณ์ในนิตยสาร", tag: "แฟชั่น", icon: Camera },
]
function CardGrid({ cards }: { cards: Card[] }) {
  return <div className="grid gap-6 sm:grid-cols-2">{cards.map(({ image, title, description, tag, icon: Icon }) => <article key={title} className="group overflow-hidden rounded-[1.75rem] border border-white/60 bg-card/70 shadow-lg shadow-primary/10 backdrop-blur-md transition hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20"><div className="relative aspect-[4/3] overflow-hidden"><img src={image} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-card/85 px-3 py-1 text-xs font-semibold text-primary shadow-sm backdrop-blur-md"><Icon className="h-3.5 w-3.5" aria-hidden="true" />{tag}</span></div><div className="p-5"><h3 className="font-serif text-xl font-bold text-royal">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p></div></article>)}</div>
}
export function PortfolioSection() {
  return <section id="portfolio" className="scroll-mt-16 px-4 py-16 sm:py-24"><div className="mx-auto max-w-6xl"><div className="text-center"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">เส้นทางของซินดี้</p><h2 className="mt-3 flex items-center justify-center gap-2 font-serif text-4xl font-bold text-balance text-royal sm:text-5xl"><Clover className="h-8 w-8 text-primary" aria-hidden="true" />ผลงาน</h2><p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">รวมผลงานที่ซินดี้ตั้งใจสร้างสรรค์และช่วงเวลาที่เปล่งประกายบนเวที</p></div><div className="mt-12"><CardGrid cards={works} /></div></div></section>
}
