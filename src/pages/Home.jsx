import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Church,
  Cross,
  HandHeart,
  Heart,
  Sparkles,
  Users,
} from 'lucide-react'
import ImagePlaceholder from '../components/ui/ImagePlaceholder'
import SectionHeading from '../components/ui/SectionHeading'
import { ButtonLink } from '../components/ui/Button'
import Ornament from '../components/ui/Ornament'

const apostolates = [
  {
    icon: Church,
    title: 'Eucharistic Celebrations',
    description:
      'Gathering around the Holy Mass, Adoration and Benediction to deepen our relationship with Christ.',
  },
  {
    icon: Heart,
    title: 'Family Consecration',
    description:
      'Consecrating homes to the Sacred Heart of Jesus and the Immaculate Heart of Mary.',
  },
  {
    icon: Users,
    title: 'Family Formation',
    description:
      'Encouraging families, parents and young people to grow in Christian faith and values.',
  },
  {
    icon: HandHeart,
    title: 'Charitable Outreach',
    description:
      'Extending love and practical support to the poor, vulnerable and those in need.',
  },
]

const programs = [
  {
    number: '01',
    title: 'Home Consecration',
    description:
      'Welcoming Christ into the heart of family life through prayer and the consecration of the home.',
    icon: Church,
  },
  {
    number: '02',
    title: 'Novena Prayer',
    description:
      'A journey of prayer and spiritual commitment through nine-day, nine-week and nine-month novenas.',
    icon: Cross,
  },
  {
    number: '03',
    title: 'Parents’ Retreats',
    description:
      'Creating opportunities for couples to reflect on Christian marriage, love and family commitment.',
    icon: Heart,
  },
]

const missionPoints = [
  {
    icon: Heart,
    title: 'Strengthen Families',
    text: 'Building homes rooted in Christian love.',
  },
  {
    icon: Cross,
    title: 'Deepen Faith',
    text: 'Growing through prayer and the Sacraments.',
  },
  {
    icon: HandHeart,
    title: 'Serve Others',
    text: 'Sharing Christ’s love through charity.',
  },
]

const heroSlides = [
  {
    src: `${import.meta.env.BASE_URL}image(01).jpeg`,
    ratio: '503 / 504',
    desktop: 'center 42%',
    tablet: 'center 40%',
    mobile: 'center 45%',
  },
  {
    src: `${import.meta.env.BASE_URL}images (02).jpeg`,
    ratio: '495 / 619',
    desktop: 'center 30%',
    tablet: 'center 28%',
    mobile: 'center 30%',
  },
  {
    src: `${import.meta.env.BASE_URL}image (03).jpeg`,
    ratio: '654 / 872',
    desktop: 'center 28%',
    tablet: 'center 26%',
    mobile: 'center 30%',
  },
]

const SLIDE_INTERVAL = 6000

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  // Track the user's motion preference live, including mid-session changes.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => setReducedMotion(event.matches)

    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  // Advance the slideshow every six seconds. Cleaned up on unmount.
  useEffect(() => {
    if (reducedMotion) return undefined

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, SLIDE_INTERVAL)

    return () => window.clearInterval(timer)
  }, [reducedMotion])

  // Warm the browser cache so each crossfade is instant.
  useEffect(() => {
    heroSlides.forEach(({ src }) => {
      const image = new Image()
      image.src = src
    })
  }, [])

  return (
    <>
      {/* HERO — ANIMATED SLIDESHOW */}
      <section className="home-hero relative overflow-hidden bg-black">
        <div className="hero-bg" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.src}
              className={`hero-slide${index === activeSlide ? ' is-active' : ''}`}
              style={{
                '--hero-pos': slide.desktop,
                '--hero-pos-tablet': slide.tablet,
                '--hero-pos-mobile': slide.mobile,
                '--hero-ratio': slide.ratio,
              }}
            >
              {/* Enlarged, blurred copy fills the space around the portrait image. */}
              <img
                src={slide.src}
                alt=""
                className="hero-slide-fill"
                draggable="false"
                decoding="async"
              />

              {/* Sharp foreground image; contained on phones so nothing is cut off. */}
              <img
                src={slide.src}
                alt=""
                className="hero-slide-image"
                draggable="false"
                decoding="async"
              />
            </div>
          ))}

          <div className="hero-scrim" />
        </div>

        <div className="container-main hero-content">
          <div className="mx-auto max-w-4xl text-center">
            <span className="eyebrow eyebrow-light hero-reveal hero-rise-1">
              Faith · Family · Consecration
            </span>

            <h1 className="heading-serif mt-6 text-[clamp(2.6rem,6vw,4.8rem)] text-white">
              <span className="hero-reveal hero-rise-2 block">
                Bringing the Church Back to the
              </span>
              <span className="hero-reveal hero-rise-3 mt-1 block italic">
                Family.
              </span>
            </h1>

            <p className="hero-lede hero-reveal hero-rise-4 mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/90 md:text-base">
              A Catholic family prayer community dedicated to strengthening
              Christian homes through consecration, prayer, spiritual formation
              and charitable service.
            </p>

            <div className="hero-actions hero-reveal hero-rise-5 mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink
                to="/about"
                className="w-full justify-center md:w-auto"
              >
                Discover Our Mission
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                to="/contact"
                variant="light"
                className="w-full justify-center md:w-auto"
              >
                Connect With Us
              </ButtonLink>
            </div>

            <div className="hero-quote hero-reveal hero-rise-6 mx-auto mt-9 flex max-w-xl flex-col items-center gap-3 border-t border-white/25 pt-6">
              <Heart size={18} className="text-white/80" aria-hidden="true" />

              <p className="font-heading text-lg italic leading-snug text-white/90">
                “There is truly no greater source of treasure for the family.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION — WHITE */}
      <section className="section-padding bg-paper">
        <div className="container-main grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <ImagePlaceholder
              label="Catholic family prayer gathering"
              className="h-[min(52vh,410px)] min-h-[260px] rounded-sm"
            />

            <div
              className="absolute -bottom-5 -right-4 hidden h-28 w-28 border-[7px] border-paper bg-red/10 md:block"
              aria-hidden="true"
            />
          </div>

          <div className="lg:pl-5">
            <SectionHeading
              eyebrow="Welcome to our community"
              title="A Family United in Faith and Prayer"
              description="The Holy Family Novena Prayer Group brings Catholic families together to share the Word of God, grow in holiness and strengthen the spiritual foundation of their homes."
            />

            <p className="mt-4 text-sm leading-8 text-black">
              Through monthly gatherings, Eucharistic celebrations, home
              consecration and family devotions, we seek to make faith an
              active and meaningful part of everyday family life.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Prayer', 'Formation', 'Service'].map((item) => (
                <span
                  key={item}
                  className="border border-black/15 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-black"
                >
                  {item}
                </span>
              ))}
            </div>

            <Link to="/about" className="text-link mt-6">
              Learn About Our Story
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION STRIP — DARK RED */}
      <section className="border-y border-white/10 bg-dark-red">
        <div className="container-main py-9 sm:py-11">
          <div className="grid gap-8 text-center sm:grid-cols-3 sm:gap-4 sm:divide-x sm:divide-white/10">
            {missionPoints.map((item) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center px-4"
                >
                  <Icon
                    size={25}
                    className="text-white"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />

                  <div
                    className="mt-3 h-[2px] w-7 bg-red"
                    aria-hidden="true"
                  />

                  <h2 className="mt-3 font-heading text-2xl text-white">
                    {item.title}
                  </h2>

                  <p className="mt-1.5 text-xs leading-6 text-white/90">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* APOSTOLATES — WHITE */}
      <section className="section-padding bg-paper">
        <div className="container-main">
          <SectionHeading
            eyebrow="Our spiritual mission"
            title="Apostolates Rooted in Faith"
            description="Our ministry brings families together through spiritual devotion, formation and service to others."
            align="center"
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {apostolates.map((item) => {
              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="card-sacred group relative p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center bg-mist text-red transition-colors duration-300 group-hover:bg-red group-hover:text-white">
                    <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-heading text-2xl leading-tight text-black">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-7 text-black">
                    {item.description}
                  </p>

                  <div
                    className="mt-5 h-px w-8 bg-red/40 transition-all duration-300 group-hover:w-14 group-hover:bg-red"
                    aria-hidden="true"
                  />
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* HOME CONSECRATION — MIST */}
      <section className="overflow-hidden bg-mist/55">
        <div className="grid flex-1 lg:grid-cols-2">
          <ImagePlaceholder
            label="Home consecration ceremony"
            className="min-h-[300px] lg:min-h-[460px]"
          />

          <div className="flex items-center px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
            <div className="max-w-lg">
              <span className="eyebrow">The heart of our charism</span>

              <h2 className="heading-serif mt-4 text-[clamp(2rem,4vw,3.2rem)] text-black">
                Consecrating Our Homes to Christ
              </h2>

              <p className="mt-4 text-sm leading-8 text-black">
                Through the enthronement of the Sacred Heart of Jesus and the
                Immaculate Heart of Mary, families are encouraged to establish
                a home sanctuary dedicated to prayer, devotion and Christian
                living.
              </p>

              <ul className="mt-5 space-y-3">
                {[
                  'Enthronement of the Sacred Heart of Jesus',
                  'Devotion to the Immaculate Heart of Mary',
                  'Prayer and faith at the centre of family life',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-black"
                  >
                    <Cross
                      size={14}
                      className="mt-1 shrink-0 text-red"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <ButtonLink to="/ministry" className="mt-7">
                Explore Home Consecration
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS — WHITE */}
      <section className="section-padding bg-paper">
        <div className="container-main">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Growing together"
              title="Our Spiritual Programs"
              description="Opportunities for individuals and families to strengthen their relationship with God."
            />

            <Link to="/programs" className="text-link shrink-0">
              All Programs
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon

              return (
                <article
                  key={program.number}
                  className="group border border-black/10 border-t-[3px] border-t-red bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-sacred sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-4xl text-red/35">
                      {program.number}
                    </span>

                    <Icon
                      size={24}
                      className="text-black"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-heading text-[1.75rem] leading-tight text-black">
                    {program.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-black">
                    {program.description}
                  </p>

                  <Link to="/programs" className="text-link mt-5">
                    Learn More
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* LETTERS TO GOD — BLACK */}
      <section className="relative overflow-hidden bg-black py-12 text-white sm:py-14">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full border border-white/10"
          aria-hidden="true"
        />

        <div className="container-main relative z-10 grid items-center gap-9 lg:grid-cols-[1fr_0.78fr] lg:gap-14">
          <div>
            <span className="eyebrow eyebrow-light">A journey of faith</span>

            <h2 className="heading-serif mt-4 text-[clamp(2.2rem,4.6vw,3.7rem)] text-white">
              The Annual Letters to God
            </h2>

            <div className="mt-4 h-[3px] w-14 bg-red" aria-hidden="true" />

            <p className="mt-4 max-w-xl text-sm leading-8 text-white/90">
              At the beginning of each year, members write personal letters
              expressing their intentions and pressing needs. These intentions
              become part of a shared journey of prayer throughout the year.
            </p>

            <ButtonLink to="/letters-to-god" className="mt-6">
              Discover This Tradition
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[290px] rotate-2 border border-white/40 bg-paper p-7 text-center shadow-2xl shadow-black/20">
              <span
                className="absolute inset-3 border border-black/10"
                aria-hidden="true"
              />

              <div className="relative">
                <BookOpen
                  size={42}
                  className="mx-auto text-red"
                  strokeWidth={1.1}
                  aria-hidden="true"
                />

                <p className="heading-serif mt-4 text-[2.15rem] leading-none text-black">
                  Letters of Faith
                </p>

                <p className="mt-3 text-[8px] font-semibold uppercase tracking-[0.2em] text-black">
                  Prayer · Hope · Trust
                </p>

                <Sparkles
                  className="mx-auto mt-4 text-red"
                  size={18}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER — WHITE */}
      <section className="section-padding bg-paper">
        <div className="container-main grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <ImagePlaceholder
            label="Father Christopher Onyenobi portrait"
            className="h-[min(50vh,410px)] min-h-[260px] rounded-t-[140px] border border-black/25"
          />

          <div>
            <span className="eyebrow">Spiritual leadership</span>

            <h2 className="heading-serif mt-4 text-[clamp(2rem,4vw,3.2rem)] text-black">
              A Message from Our Founder
            </h2>

            <p className="mt-4 text-sm leading-8 text-black">
              Father Christopher Onyenobi is associated with the founding and
              spiritual leadership of the Holy Family Novena Prayer Group. His
              approved biography and welcome message will be presented here.
            </p>

            <div className="mt-4 border-l-2 border-red bg-white/60 px-4 py-3">
              <p className="text-xs leading-6 text-black">
                Founder biography pending organizational confirmation.
              </p>
            </div>

            <div className="mt-6">
              <Ornament tone="red" />
            </div>

            <ButtonLink to="/founder" variant="outline" className="mt-6">
              About Our Founder
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* DONATION CTA — WHITE */}
      <section className="bg-mist/45 section-padding-sm">
        <div className="container-main">
          <div className="border border-black/10 bg-white/70 px-6 py-9 text-center sm:px-10 sm:py-10">
            <HandHeart
              size={34}
              className="mx-auto text-red"
              strokeWidth={1.3}
              aria-hidden="true"
            />

            <span className="eyebrow mt-4 justify-center">
              Share in our mission
            </span>

            <h2 className="heading-serif mx-auto mt-3 max-w-2xl text-[clamp(2rem,4vw,3rem)] text-black">
              Help Us Extend the Love of Christ
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-black">
              Your generosity supports the spiritual programs and charitable
              activities of the ministry.
            </p>

            <ButtonLink to="/donate" className="mt-6">
              Learn How to Give
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* CONTACT CTA — WHITE */}
      <section className="border-t border-black/10 bg-paper py-10 sm:py-12">
        <div className="container-main flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <span className="eyebrow">You are welcome here</span>

            <h2 className="heading-serif mt-3 text-[clamp(1.8rem,3.4vw,2.5rem)] text-black">
              Let Us Grow Together in Faith.
            </h2>
          </div>

          <ButtonLink to="/contact" className="shrink-0">
            Connect With Our Ministry
            <CalendarDays size={16} aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
