import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Heart, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FriendGrid, KindnessNote, SectionHeading } from "@/components/world-experiences";
import { pageHead } from "@/lib/world";
import { CharacterArt, GadgetArt } from "@/components/world-illustrations";
import nobita from "@/assets/nobita-adventure.png.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Nobita Nobi — Small boy, boundless dreams",
      "Step into Nobita’s nostalgic world of friendship, kindness, and a little Doraemon magic.",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-image">
          <img
            src={nobita.url}
            alt="Nobita smiling in his yellow hoodie, with a steam train, Big Ben, and a red double-decker bus"
            fetchPriority="high"
          />
        </div>
        <div className="hero-wash" />
        <div className="cloud cloud-one" />
        <div className="cloud cloud-two" />
        <span className="hero-spark spark-one">✦</span>
        <span className="hero-spark spark-two">✧</span>
        <div className="hero-float float-copter" aria-hidden="true">
          <GadgetArt name="Take-copter" />
        </div>
        <div className="hero-float float-friend" aria-hidden="true">
          <CharacterArt name="Doraemon" />
        </div>
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span />
            WELCOME TO A WORLD OF WONDER
          </div>
          <p className="japanese-label">
            のび太の世界 <span> • </span> THE BOY WE GREW UP WITH
          </p>
          <h1>
            Nobita Nobi<span>.</span>
          </h1>
          <h2>
            Small boy.
            <br />
            Boundless dreams.
          </h2>
          <p className="hero-copy">
            A little clumsy. A little curious. All heart.
            <br />
            Step into a world where friendship is forever
            <br className="desktop-break" /> and a little magic is always around the corner.
          </p>
          <div className="hero-actions">
            <Button variant="adventure" size="lg" asChild>
              <Link to="/about">
                Explore his world <ArrowRight />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/magic">
                <Sparkles />A little surprise
              </Link>
            </Button>
          </div>
          <div className="hero-footnote">
            <Heart size={15} />
            <span>For the child in all of us.</span>
          </div>
        </div>
        <div className="hero-sticker">
          <span className="sticker-star">
            <Star size={18} />
          </span>
          <span>
            Ordinary boy.
            <br />
            <strong>Extraordinary heart.</strong>
          </span>
        </div>
        <div className="hero-bottom">
          <span className="hero-gang" aria-label="Doraemon, Shizuka, Gian and Suneo">
            {["Doraemon", "Shizuka", "Gian", "Suneo"].map((n) => (
              <CharacterArt key={n} name={n} />
            ))}
          </span>
          <span>FRIENDSHIP. DAYDREAMS. ENDLESS POSSIBILITIES.</span>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Discover the world below"
            onClick={() =>
              document.getElementById("little-things")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <ArrowDown size={18} />
          </Button>
        </div>
      </section>
      <section id="little-things" className="intro-band">
        <span className="tiny-star">✦</span>
        <p>
          Not every hero wears a cape.
          <br />
          <strong>Some wear a yellow sweater.</strong>
        </p>
        <span className="intro-caption">
          And remind us that being yourself
          <br />
          is a pretty wonderful thing.
        </span>
        <span className="tiny-star">✧</span>
      </section>
      <section className="content-section">
        <SectionHeading
          eyebrow="BETTER TOGETHER"
          title="A gang like no other."
          text="Different personalities. Countless adventures. One unforgettable friendship."
          link={{ to: "/friends", label: "Meet the whole gang" }}
        />
        <FriendGrid />
      </section>
      <section className="dream-band">
        <div className="dream-symbol">
          <GadgetArt name="Anywhere Door" tone="pink" />
        </div>
        <div>
          <span className="eyebrow">IMAGINATION HAS NO LIMITS</span>
          <h2>
            Where would you go
            <br />
            with an Anywhere Door?
          </h2>
          <p>
            Beyond the rooftops. Back to a favorite memory.
            <br />
            Or somewhere you haven’t dreamed of yet.
          </p>
          <Button variant="adventure" size="lg" asChild>
            <Link to="/magic">
              Open a little possibility <ArrowRight />
            </Link>
          </Button>
        </div>
        <span className="dream-japanese">どこでもドア</span>
      </section>
      <div className="content-section note-section">
        <KindnessNote />
      </div>
    </>
  );
}
