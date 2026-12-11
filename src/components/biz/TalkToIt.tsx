import { CallDemo } from "@/components/biz/CallDemo";
import { ChatPlayground } from "@/components/biz/ChatPlayground";
import { useBiz } from "@/components/biz/biz";
import { Reveal } from "@/components/Reveal";

/** Call it, then text it: the two demos side by side, both speaking as the visitor's business. */
export function TalkToIt({ label = "Don't take my word for it" }: { label?: string }) {
  const b = useBiz();
  return (
    <section className="border-t border-border-strong py-[clamp(56px,8vw,104px)]">
      <div className="wrap">
        <Reveal className="mb-10 max-w-[760px]">
          <p className="mono-label m-0 flex items-center gap-2.5 text-brown-soft before:h-px before:w-3.5 before:bg-primary before:content-['']">
            {label}
          </p>
          <h2 className="m-0 mt-4 text-[clamp(2rem,4.8vw,3.6rem)] leading-[1.06]">
            Now call it. <em className="italic text-primary">Then text it.</em>
          </h2>
          <p className="m-0 mt-4 max-w-[56ch] text-[1rem] leading-relaxed text-brown">
            Both demos answer as <strong className="font-medium text-foreground">{b.name}</strong>.
            Play the customer: book, ask for prices, say it's urgent. The real versions run on your
            own number and your own info.
          </p>
        </Reveal>
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Reveal className="min-w-0">
            <CallDemo />
          </Reveal>
          <Reveal className="min-w-0" delay={90}>
            <ChatPlayground />
          </Reveal>
        </div>
        <p className="m-0 mt-4 text-[0.78rem] text-brown-soft">
          Demos run in your browser with your browser's own voice. Nothing is recorded or sent.
        </p>
      </div>
    </section>
  );
}
