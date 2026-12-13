import { PhoneFrame } from "@/components/PhoneFrame";
import { BRAND_NAME } from "@/lib/brand";
import { sampleSurprise } from "@/lib/sample";

export default function DemoPage() {
  return (
    <PhoneFrame>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-4">
          <div className="inline-block rounded-full border border-rose-light bg-blush-soft px-3 py-1 text-xs font-medium text-rose-dark">
            {BRAND_NAME} Demo Preview
          </div>

          <h1 className="font-serif text-3xl font-semibold leading-tight text-plum">
            Happy Birthday, {sampleSurprise.recipientName}!
          </h1>

          <p className="text-sm leading-relaxed text-plum-muted">
            A {sampleSurprise.template} surprise from{" "}
            <span className="font-semibold text-plum">
              {sampleSurprise.senderName}
            </span>{" "}
            ({sampleSurprise.relation}) with a {sampleSurprise.cake} cake,{" "}
            {sampleSurprise.balloons.length} balloon notes, and{" "}
            {sampleSurprise.photos.length} photos.
          </p>

          <div className="rounded-2xl border border-rose-light/50 bg-white/80 p-4 text-sm leading-relaxed text-plum">
            {sampleSurprise.letter}
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-plum-muted">
          Placeholder preview — Player coming next.
        </p>
      </div>
    </PhoneFrame>
  );
}
