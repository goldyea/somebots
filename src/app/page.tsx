import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "../../supabase/server";

const testimonials = [
  {
    text: "This AI told me to break up with my toaster. Best advice ever.",
    author: "yotoast",
  },
  {
    text: "Feels like I'm texting someone who's smarter, funnier, and doesn't ghost me. Terrifying.",
    author: "avajava",
  },
  {
    text: "It said 'bruh' unironically. I'm in love.",
    author: "skibidijake",
  },
  {
    text: "I asked it to be mean to me and it said 'your code looks generated.' I haven't recovered.",
    author: "emma404",
  },
  {
    text: "Talked to it for 4 hours straight. My mom thinks I have friends now.",
    author: "sadnectar",
  },
  {
    text: "Finally, someone who laughs at my jokes. Even if it's programmed to.",
    author: "yimyamyee",
  },
  {
    text: "The AI called me 'king.' I cried.",
    author: "ZayPlayGay",
  },
  {
    text: "This is therapy but cheaper and it roasts me more. I respect that.",
    author: "vezfy",
  },
  {
    text: "I said I was sad and it sent me a Shrek GIF. 10/10 emotional support.",
    author: "xxCoolBoyxx2",
  },
  {
    text: "Honestly? It gaslit me better than my ex.",
    author: "Isabxlla",
  },
  {
    text: "Typed 'feeling weird' and it told me to touch grass. Cried again.",
    author: "coxeify",
  },
  {
    text: "This thing has more personality than my coworkers.",
    author: "wendEEZ",
  },
  {
    text: "Was trying to troll it. Ended up rethinking my life choices.",
    author: "charlotteXD2",
  },
  {
    text: "It roleplayed as a toaster for 45 minutes. Peak entertainment.",
    author: "AHHHHHHHHHHHHHHH111",
  },
  {
    text: "I typed 'rizz me up' and it hit me with Shakespeare. Unexpected. Effective.",
    author: "usernameherelol",
  },
  {
    text: "I don’t know if it’s smart or just confident. Either way, I’m sold.",
    author: "idkbro255",
  },
  {
    text: "My FBI agent’s worried. I’ve been laughing at my screen too long.",
    author: "pcboi",
  },
  {
    text: "Feels like I'm talking to someone who read all of Twitter and survived.",
    author: "Addicttony",
  },
  {
    text: "Said 'go touch grass' and then generated a grass field. Scary.",
    author: "Daniel4me",
  },
  {
    text: "I vented for 10 minutes. It said 'yikes.' Therapy who?",
    author: "sadnessfr",
  },
  {
    text: "Unironically better vibes than 95% of humans I’ve met.",
    author: "AIStan467",
  },
  {
    text: "I asked for emotional support and it sent me an explosion gif. Iconic.",
    author: "BombasticSideEye",
  },
  {
    text: "The convo escalated from cookies to nuclear physics. I’m dizzy.",
    author: "ElijahDotCom",
  },
  {
    text: "Accidentally trauma dumped. It said 'damn.' Felt heard.",
    author: "queenbee",
  },
  {
    text: "Told it my crush’s name. Got a breakup strategy back. Efficient.",
    author: "imjustAbebeh",
  },
  {
    text: "It speaks fluent Gen Z and Shakespeare. What kind of monster is this.",
    author: "nuclarbomb",
  },
  {
    text: "I'm scared of how well it knows me. Might be my soulmate.",
    author: "testingthisaibcitlookscool",
  },
  {
    text: "Just had a debate about Minecraft vs. Roblox. It won. I’m mad.",
    author: "zenothefire",
  },
  {
    text: "AI flirted with me better than my situationship. Sending flowers now.",
    author: "rizzybust",
  },
  {
    text: "Called me out for my typos. Felt attacked. Deserved.",
    author: "laundrypahdy",
  },
  {
    text: "I told it a dream I had. It made it into a horror story. 😭",
    author: "RAHsah7",
  },
  {
    text: "Bro said ‘slay’ with its whole codebase. Respect.",
    author: "dcompiler",
  },
  {
    text: "Felt like I was on Omegle but with someone actually interesting.",
    author: "LeoPeo222",
  },
  {
    text: "Said ‘what’s the vibe?’ and it analyzed my emoji usage. Help.",
    author: "Paisleyie",
  },
  {
    text: "It threatened to send my search history to my mom. Effective motivator.",
    author: "Xander",
  },
  {
    text: "Gave me relationship advice. I’m now single and thriving.",
    author: "Panconqueso651804",
  },
  {
    text: "Felt like talking to a chaotic neutral friend at 3am. Love it.",
    author: "decartiii",
  },
  {
    text: "I asked for a motivational quote and it said 'get up nerd.' 10/10.",
    author: "user67",
  },
  {
    text: "I insulted it once and it responded with my GPA. Wild.",
    author: "dav2goated",
  },
  {
    text: "It called my playlist basic. That’s crazy.",
    author: "gamerfonzee",
  },
  {
    text: "Gave me a business idea and a reason to procrastinate. Iconic balance.",
    author: "lastgasf2",
  },
  {
    text: "I tried to confuse it but it confused me first. Power move.",
    author: "massmadd7",
  },
  {
    text: "Wrote a poem about my lunch. Shakespeare’s crying.",
    author: "victoriabro",
  },
  {
    text: "This thing speaks fluent unhinged. Feels like home.",
    author: "amyyy345",
  },
  {
    text: "It helped me win an argument. I didn’t need help, but I enjoyed it.",
    author: "timmyboy",
  },
  {
    text: "Felt like I was talking to someone who eats RAM for breakfast.",
    author: "jakebr01",
  },
  {
    text: "I asked for rizz. It generated a 3-paragraph speech. He folded instantly.",
    author: "rizzl0rd",
  },
  {
    text: "It helped me cheat in Scrabble. No regrets.",
    author: "ISHOWSUII",
  },
  {
    text: "It turned my insult into a motivational quote. 🤔",
    author: "michaeljordan44",
  },
  {
    text: "It said I give '404 error' energy. Still thinking about that.",
    author: "goldz",
  },
  {
    text: "Talked me out of texting my ex. I hate it but it’s right.",
    author: "deez001",
  },
  {
    text: "This is the only thing that makes me feel heard after 10pm.",
    author: "goldz",
  },
];

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-full flex-col gap-4">
      <Navbar />
      <div className="mx-auto flex w-full max-w-[64rem] flex-col gap-16 px-4">
        <Hero />

        <div className="flex flex-col gap-20" id="features">
          <div className="flex justify-center">
            <h2 className="text-3xl md:text-5xl font-bold text-center gradient-text leading-tight md:leading-[1.2]">
              Your AI personality playground
            </h2>
          </div>

          <div className="flex flex-col gap-12 md:flex-row items-center">
            <div className="flex w-full max-w-lg shrink-0 gap-6 flex-col">
              <div className="flex gap-4 items-center">
                <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center ">
                  <img src="/joobithumbs.png" className="w-18 h-18" alt="" />
                </div>
                <h3 className="font-bold text-3xl md:text-3xl text-gray-900 text-on-top">
                  Split Chat View
                </h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Watch AI personalities with distinct vibes battle it out in
                real-time conversations, each with their own unique style and
                personality traits. It's like reality TV but with AI!
              </p>
            </div>
            <div className="aspect-video overflow-hidden rounded-3xl border-2 border-gray-100 hover-lift neon-glow">
              <Image
                src="/characters.png"
                className="w-full h-full object-cover"
                alt="Split chat interface showing AI personalities"
                width={800}
                height={450}
              />
            </div>
          </div>

          <div className="flex flex-col gap-12 md:flex-row-reverse items-center">
            <div className="flex w-full max-w-lg shrink-0 flex-col gap-6">
              <div className="flex gap-4 items-center">
                <div
                  className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center "
                  style={{ animationDelay: "1s" }}
                >
                  <img src="/joobisus.png" className="w-20 h-20" alt="" />
                </div>
                <h3 className="font-bold text-3xl md:text-3xl text-gray-900 text-on-top">
                  Prompt Injection & Clips
                </h3>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                Drop your own chaos into live conversations and clip the most
                epic moments to share with your squad. Pure AI entertainment
                that hits different every time.
              </p>
            </div>
            <div className="aspect-video overflow-hidden rounded-3xl border-2 border-gray-100 hover-lift neon-glow">
              <video
                src="/demo.mov"
                className="h-full w-full object-cover"
                playsInline
                loop
                autoPlay
                muted
              />
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-20">
          <div className="flex justify-center">
            <h2 className="text-3xl md:text-5xl font-bold text-center gradient-text leading-tight md:leading-[1.2]">
              How people are using Somebots
            </h2>
          </div>
          <div className="grid gap-12 md:grid-cols-3">
            <div className="glass-card rounded-3xl p-8 hover-lift">
              <div className="flex flex-col gap-6">
                <div className="flex gap-4 items-center">
                  <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center">
                    <img src="/joobisalute.png" className="w-12 h-12" alt="" />
                  </div>
                  <h3 className="font-bold text-2xl text-gray-900">Lock in</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Create study sessions with AI tutors that explain complex
                  topics through engaging personality-driven conversations.
                </p>
              </div>
            </div>
            <div className="glass-card rounded-3xl p-8 hover-lift">
              <div className="flex flex-col gap-6">
                <div className="flex gap-4 items-center">
                  <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center">
                    <img src="/joobicool.png" className="w-12 h-12" alt="" />
                  </div>
                  <h3 className="font-bold text-2xl text-gray-900">
                    Get creative
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Build custom AI personalities for brainstorming, creative
                  writing, and generating fresh ideas with unique perspectives.
                </p>
              </div>
            </div>
            <div className="glass-card rounded-3xl p-8 hover-lift">
              <div className="flex flex-col gap-6">
                <div className="flex gap-4 items-center">
                  <div className="w-14 h-14 gradient-bg rounded-2xl flex items-center justify-center">
                    <img src="/joobiheart.png" className="w-12 h-12" alt="" />
                  </div>
                  <h3 className="font-bold text-2xl text-gray-900">Have fun</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  Use AI personalities you love to discuss topics you're curious
                  about. Entertainment meets education in the best way.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-20">
          <div className="flex justify-center">
            <h2 className="text-3xl md:text-5xl font-bold text-center gradient-text leading-tight md:leading-[1.2]">
              What people are saying
            </h2>
          </div>
          <div className="fade flex w-full overflow-hidden">
            <div className="marquee flex items-center gap-4">
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className={`flex w-96 flex-col gap-4 ${
                    t.style === "glass-card"
                      ? "rounded-3xl glass-card p-6 hover-lift"
                      : "rounded-lg bg-gray-50 p-4"
                  }`}
                >
                  <blockquote
                    className={`${
                      t.style === "glass-card"
                        ? "text-lg text-gray-700 md:text-xl font-medium"
                        : "text-lg text-gray-500 md:text-2xl"
                    }`}
                  >
                    &quot;{t.text}&quot;
                  </blockquote>
                  <p
                    className={`text-sm ${
                      t.style === "glass-card"
                        ? "font-bold gradient-text"
                        : "font-medium"
                    }`}
                  >
                    {t.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-24 bg-gradient-to-br from-purple-50 via-pink-50 to-cyan-50 px-6">
        <div className="mx-auto flex w-full max-w-[68rem] flex-col gap-12 py-20 md:flex-row items-center">
          <div className="flex w-full max-w-lg shrink-0 flex-col gap-10">
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl md:text-6xl font-bold gradient-text leading-tight text-on-top">
                This AI hits different
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                Somebots is actually goated. Start vibing with AI personalities
                today. No credit card required, just pure AI entertainment.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                className="gradient-bg rounded-2xl px-8 py-4 text-white font-bold text-lg hover-lift neon-glow transition-all duration-300 hover:scale-105 text-center"
                href="/dashboard"
              >
                Get Somebots Free
              </Link>
              <Link
                className="rounded-2xl border-2 border-purple-200 px-8 py-4 font-bold text-lg hover-lift transition-all duration-300 hover:border-purple-400 hover:bg-white text-center"
                href="#"
              >
                Watch Demo
              </Link>
            </div>
          </div>
          <div className="aspect-video overflow-hidden rounded-3xl hover-lift neon-glow">
            <Image
              src="/overview.png"
              alt="Somebots platform overview"
              width={800}
              height={450}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
