"use client";

import Image from "next/image";
import { useState } from "react";

export function FounderStorySection() {
  const [lang, setLang] = useState<"en" | "hi">("en");

  return (
    <section className="relative border-b border-black/10 bg-transparent py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        <div className="mx-auto max-w-4xl rounded-3xl border border-black/12 bg-[#f7f5f1]/92 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.06)] backdrop-blur-sm sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-5 border-b border-black/10 pb-6">
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Editorial Circular Founder Portrait Placeholder */}
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#d4af37]/75 bg-white p-0.5 shadow-[0_10px_30px_rgba(154,107,22,0.18)] sm:h-24 sm:w-24">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src="/images/founder-placeholder.jpg"
                    alt="Mr. Syam Shukla — Founder, Vedachal & SUFO"
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#9a6b16]">
                  Founder&apos;s Vision • Mr. Syam Shukla
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-medium text-black sm:text-5xl">
                  {lang === "en" ? (
                    <>
                      Rooted in{" "}
                      <span className="font-display font-black tracking-[-0.02em] text-gold-gradient">
                        HERITAGE.
                      </span>
                    </>
                  ) : (
                    <>
                      भारतीय विरासत,{" "}
                      <span className="font-display font-bold text-gold-gradient">
                        वेदों से प्रेरित।
                      </span>
                    </>
                  )}
                </h2>
              </div>
            </div>

            {/* English / Hindi Toggle */}
            <div className="flex items-center gap-1.5 rounded-full border border-black/15 bg-white p-1">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition ${
                  lang === "en"
                    ? "bg-black text-white"
                    : "bg-transparent text-black hover:text-[#9a6b16]"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.12em] transition ${
                  lang === "hi"
                    ? "bg-black text-white"
                    : "bg-transparent text-black hover:text-[#9a6b16]"
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          {lang === "en" ? (
            <div className="mt-7 space-y-4 font-serif text-lg leading-[1.55] text-black sm:text-[21px]">
              <p className="italic text-[#9a6b16]">
                &ldquo;Namaste, I am Syam Shukla.&rdquo;
              </p>
              <p>
                Throughout my journey, I have always believed that food is more
                than just taste. It is deeply connected to our culture,
                traditions, and stories. This thought inspired me to create an
                experience that we now know as <strong>Vedachal</strong>.
              </p>
              <p>
                Vedachal is a premium vegetarian dining concept bringing
                together India&apos;s iconic dishes, from Kashmir to
                Kanyakumari, with international fusion cuisine. Along with
                signature mocktails, molecular drinks, and food served in
                traditional bronze utensils, every café features carvings,
                artwork, and murals inspired by stories from the Vedas, Puranas,
                and Upanishads.
              </p>
              <p className="pt-2 font-medium text-black">
                My dream is to take India&apos;s flavors and heritage through
                Vedachal from India to the entire world.
              </p>
            </div>
          ) : (
            <div className="mt-7 space-y-4 font-serif text-lg leading-[1.7] text-black sm:text-[21px]">
              <p className="italic text-[#9a6b16]">
                &ldquo;नमस्कार, मैं श्याम शुक्ला हूँ।&rdquo;
              </p>
              <p>
                अपने सफर में मैंने हमेशा महसूस किया है कि भोजन सिर्फ़ स्वाद नहीं,
                बल्कि हमारी संस्कृति, परंपराओं और कहानियों से भी जुड़ा होता है। इसी
                सोच ने मुझे एक ऐसा अनुभव बनाने के लिए प्रेरित किया, जिसे आज हम
                वेदाचल के नाम से जानते हैं।
              </p>
              <p>
                वेदाचल एक प्रीमियम वेजिटेरियन डाइनिंग कॉन्सेप्ट है, जहाँ कश्मीर से
                कन्याकुमारी तक भारत के मशहूर व्यंजनों के साथ इंटरनेशनल फ्यूज़न
                कुज़ीन का संगम मिलेगा। हमारे खास मॉकटेल्स, मॉलीक्यूलर ड्रिक्स और
                पारंपरिक कांस्य के बर्तनों में परोसा गया भोजन इस अनुभव को और भी
                खास बनाएगा।
              </p>
              <p className="pt-2 font-medium text-black">
                मेरा सपना है कि वेदाचल भारतीय स्वाद और विरासत को भारत से पूरी
                दुनिया तक पहुँचाए।
              </p>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 text-xs font-semibold tracking-[0.2em] uppercase text-[#9a6b16]">
            <span>
              {lang === "en"
                ? "Vedachal — Rooted in Indian Heritage. Inspired by the Vedas."
                : "वेदाचल — भारतीय विरासत में रचा-बसा, वेदों से प्रेरित।"}
            </span>
            <span className="text-black/70">Vedachal &amp; SUFO</span>
          </div>
        </div>
      </div>
    </section>
  );
}
