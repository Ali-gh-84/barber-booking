
import {
  ArrowLeft,
  ArrowUpLeft,
  Check,
  Clock3,
  MapPin,
  Scissors,
  ShieldCheck,
  Star,
  Sparkles,
} from "lucide-react";

import heroImage from "../assets/picture/pexels-photo-7518728.avif";
import heroSecondaryImage from "../assets/picture/pexels-photo-7518742.avif";
import aboutImage from "../assets/picture/pexels-photo-8619014.avif";
import barber1Image from "../assets/picture/photo_2026-08-09_22-19-07.jpg";
import barber2Image from "../assets/picture/photo_2026-11-15_08-56-57.jpg";
import barber3Image from "../assets/picture/Cigarette Smoke Over City Lights.png";
import { useEffect, useState } from "react";

const IMAGES = {
  hero: heroImage,
  heroSecondary: heroSecondaryImage,
  about: aboutImage,
  barbers: [
    barber1Image,
    barber2Image,
    barber3Image,
  ],
};

const services = [
  {
    number: "01",
    title: "کوتاهی مو",
    description: "کوتاهی تخصصی متناسب با فرم صورت و استایل شخصی شما",
    price: "۲۵۰",
    duration: "۳۰ دقیقه",
  },
  {
    number: "02",
    title: "اصلاح ریش",
    description: "فرم‌دهی و اصلاح حرفه‌ای ریش با جزئیات دقیق",
    price: "۱۵۰",
    duration: "۲۰ دقیقه",
  },
  {
    number: "03",
    title: "پکیج VIP",
    description: "تجربه کامل کوتاهی مو، اصلاح ریش و استایلینگ",
    price: "۴۵۰",
    duration: "۶۰ دقیقه",
  },
];

const barbers = [
  {
    name: "آرمان رضایی",
    role: "Senior Barber",
    experience: "۸ سال تجربه",
    image: IMAGES.barbers[0],
  },
  {
    name: "محمد کریمی",
    role: "Master Barber",
    experience: "۶ سال تجربه",
    image: IMAGES.barbers[1],
  },
  {
    name: "پارسا احمدی",
    role: "Style Specialist",
    experience: "۴ سال تجربه",
    image: IMAGES.barbers[2],
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-12 max-w-xl">
      <div className="mb-4 flex items-center gap-2 text-sm font-medium text-amber-500">
        <span className="h-px w-8 bg-amber-500" />
        {eyebrow}
      </div>

      <h2 className="text-3xl font-bold leading-relaxed text-white md:text-4xl">
        {title}
      </h2>

      <p className="mt-4 leading-8 text-zinc-400">{description}</p>
    </div>
  );
}

function HomePage() {

  const [userExist, setUserExist] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      setUserExist(token);
    }
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#10100f] text-white">
      {/* Navbar */}
      <header className="absolute inset-x-0 top-0 z-50 border-b border-white/10">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-black">
              <Scissors size={21} />
            </div>

            <div>
              <span className="block text-lg font-black tracking-wide">
                BARBER<span className="text-amber-500">BOOK</span>
              </span>

              <span className="text-[9px] tracking-[0.3em] text-zinc-500">
                THE ART OF GROOMING
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-9 text-sm text-zinc-300 md:flex">
            <a href="#home" className="transition hover:text-amber-400">
              خانه
            </a>
            <a href="#services" className="transition hover:text-amber-400">
              خدمات
            </a>
            <a href="#barbers" className="transition hover:text-amber-400">
              آرایشگران
            </a>
            <a href="#about" className="transition hover:text-amber-400">
              درباره ما
            </a>
          </nav>

          <a
            href={userExist ? "#services" : "/register"}
            className="flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-3 text-sm font-bold text-black transition hover:bg-amber-400"
          >
            {userExist ? "سرویس ها" : "ثبت نام"}
            <ArrowUpLeft size={17} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[720px] items-center md:min-h-[850px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${IMAGES.hero}")`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-l from-[#10100f] via-[#10100f]/90 to-[#10100f]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10100f] via-transparent to-black/30" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-20 pt-36 lg:grid-cols-2 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-amber-400">
              <Sparkles size={14} />
              تجربه‌ای فراتر از یک اصلاح ساده
            </div>

            <h1 className="text-5xl font-black leading-[1.5] tracking-tight sm:text-6xl lg:text-7xl">
              استایل شما،
              <br />
              <span className="text-amber-500">امضای شماست.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-9 text-zinc-300 md:text-lg">
              جزئیات تفاوت را می‌سازند. با آرایشگران حرفه‌ای ما، استایلی
              متناسب با شخصیت خودتان تجربه کنید.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#services"
                className="flex items-center gap-3 rounded-xl bg-amber-500 px-7 py-4 font-bold text-black transition hover:-translate-y-1 hover:bg-amber-400"
              >
                مشاهده خدمات
                <ArrowLeft size={19} />
              </a>

              <a
                href="#barbers"
                className="rounded-xl border border-white/20 px-7 py-4 font-medium transition hover:border-amber-500 hover:text-amber-400"
              >
                آشنایی با تیم ما
              </a>
            </div>

            <div className="mt-16 flex flex-wrap gap-10 border-t border-white/10 pt-8">
              <div>
                <div className="text-3xl font-black text-amber-500">
                  ۸+
                </div>
                <div className="mt-2 text-sm text-zinc-400">
                  سال تجربه
                </div>
              </div>

              <div>
                <div className="text-3xl font-black text-amber-500">
                  ۳K+
                </div>
                <div className="mt-2 text-sm text-zinc-400">
                  مشتری راضی
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-3xl font-black text-amber-500">
                  4.9 <Star size={20} fill="currentColor" />
                </div>
                <div className="mt-2 text-sm text-zinc-400">
                  امتیاز مشتریان
                </div>
              </div>
            </div>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-4 rounded-[40px] border border-amber-500/30" />

              <img
                src={IMAGES.heroSecondary}
                alt="Barber shop interior"
                className="relative h-[500px] w-full rounded-[32px] object-cover"
                loading="lazy"
              />

              <div className="absolute -bottom-7 -right-10 rounded-2xl border border-white/10 bg-[#1d1c19] p-5 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500/15 text-amber-500">
                    <ShieldCheck size={23} />
                  </div>

                  <div>
                    <div className="font-bold">کیفیت تضمین‌شده</div>
                    <div className="mt-1 text-xs text-zinc-400">
                      حرفه‌ای، دقیق، متفاوت
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="خدمات"
            title="هنر ما، استایل شما"
            description="از یک کوتاهی کلاسیک تا یک استایل کاملاً اختصاصی؛ خدمات ما برای کسانی طراحی شده که به جزئیات اهمیت می‌دهند."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#191917] p-7 transition duration-300 hover:-translate-y-2 hover:border-amber-500/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-amber-500">
                    {service.number}
                  </span>

                  <Scissors
                    size={24}
                    className="text-zinc-600 transition group-hover:text-amber-500"
                  />
                </div>

                <h3 className="mt-12 text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-16 text-sm leading-7 text-zinc-400">
                  {service.description}
                </p>

                <div className="my-7 h-px bg-white/10" />

                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-xs text-zinc-500">
                      شروع قیمت
                    </div>

                    <div className="mt-2 text-2xl font-black text-amber-500">
                      {service.price}
                      <span className="mr-1 text-xs font-normal text-zinc-400">
                        هزار تومان
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-zinc-400">
                    <Clock3 size={14} />
                    {service.duration}
                  </div>
                </div>

                <a
                  href="#booking"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-3 text-sm font-medium transition hover:border-amber-500 hover:bg-amber-500 hover:text-black"
                >
                  انتخاب این خدمت
                  <ArrowLeft size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 bg-[#191917] py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <img
              src={IMAGES.about}
              alt="Modern barber shop interior"
              className="h-[420px] w-full rounded-2xl object-cover"
              loading="lazy"
            />

            <div className="absolute -bottom-7 -left-5 rounded-xl bg-amber-500 p-6 text-black shadow-xl sm:-left-7">
              <div className="text-4xl font-black">100%</div>
              <div className="mt-2 text-sm font-bold">
                تمرکز روی جزئیات
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="درباره ما"
              title="اینجا فقط موهای شما کوتاه نمی‌شود."
              description="ما باور داریم یک اصلاح حرفه‌ای فقط تغییر ظاهر نیست؛ بخشی از حس خوب شما نسبت به خودتان است. محیطی آرام، ابزارهای حرفه‌ای و تیمی که به کارش عشق می‌ورزد."
            />

            <div className="space-y-5">
              {[
                "استفاده از ابزار و محصولات حرفه‌ای",
                "توجه به سلیقه و فرم چهره هر مشتری",
                "محیطی آرام و تجربه‌ای اختصاصی",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/15 text-amber-500">
                    <Check size={16} />
                  </div>

                  <span className="text-sm text-zinc-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Barbers */}
      <section id="barbers" className="scroll-mt-24 py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="تیم ما"
            title="با متخصصان ما آشنا شوید"
            description="هر آرایشگر سبک و تخصص خودش را دارد. انتخاب با شماست؛ هنر اجرا با ما."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {barbers.map((barber) => (
              <article key={barber.name} className="group">
                <div className="relative overflow-hidden rounded-2xl bg-[#191917]">
                  <img
                    src={barber.image}
                    alt={barber.name}
                    className="h-[370px] w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    loading="lazy"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-20">
                    <div className="text-xs tracking-widest text-amber-500">
                      {barber.role}
                    </div>

                    <h3 className="mt-2 text-2xl font-bold">
                      {barber.name}
                    </h3>

                    <p className="mt-2 text-sm text-zinc-300">
                      {barber.experience}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section id="booking" className="scroll-mt-24 px-5 pb-24 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-amber-500 px-7 py-16 text-black md:px-16">
          <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full border-[40px] border-black/5" />

          <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div>
              <div className="mb-4 flex items-center gap-2 text-sm font-bold">
                <Sparkles size={17} />
                استایلت ازینجا شروع میشه
              </div>

              <h2 className="text-3xl font-black leading-relaxed md:text-5xl">
                وقتشه برای خودت وقت بذاری.
              </h2>

              <p className="mt-4 max-w-xl leading-8 text-black/70">
                خدمت موردنظرت رو انتخاب کن و تجربه متفاوتی از آرایش حرفه‌ای
                داشته باش.
              </p>
            </div>

            <a
              href="#services"
              className="flex shrink-0 items-center gap-3 rounded-xl bg-zinc-800 px-7 py-4 font-bold text-white transition hover:bg-zinc-800"
            >
              مشاهده خدمات
              <ArrowLeft size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0b0b0a]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-black">
                <Scissors size={21} />
              </div>

              <span className="text-xl font-black">
                BARBER<span className="text-amber-500">BOOK</span>
              </span>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-8 text-zinc-500">
              جایی برای تجربه استایل حرفه‌ای، کیفیت واقعی و توجه به جزئیات.
            </p>
          </div>

          <div>
            <h3 className="mb-5 font-bold">دسترسی سریع</h3>

            <div className="flex flex-col gap-4 text-sm text-zinc-400">
              <a href="#home" className="hover:text-amber-500">خانه</a>
              <a href="#services" className="hover:text-amber-500">خدمات</a>
              <a href="#barbers" className="hover:text-amber-500">آرایشگران</a>
              <a href="#about" className="hover:text-amber-500">درباره ما</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-bold">ارتباط با ما</h3>

            <div className="space-y-4 text-sm text-zinc-400">
              <div className="flex items-center gap-3">
                <MapPin size={17} className="text-amber-500" />
                آدرس آرایشگاه
              </div>

              <div className="flex items-center gap-3">
                <Clock3 size={17} className="text-amber-500" />
                شنبه تا پنجشنبه، ۹ تا ۲۱
              </div>

              {/* <div className="flex items-center gap-3">
                <Instagram size={17} className="text-amber-500" />
                Instagram
              </div> */}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} BarberBook. All rights reserved.
        </div>
      </footer>
    </main>
  );
}

export default HomePage;