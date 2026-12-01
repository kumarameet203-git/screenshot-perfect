import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, CloudSun, Sprout, Glasses } from "lucide-react";
import nobita from "@/assets/nobita-adventure.png.asset.json";
import { Button } from "@/components/ui/button";
import { KindnessNote } from "@/components/world-experiences";
import { pageHead } from "@/lib/world";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "Meet Nobita",
      "Discover the kindness, imagination, and beautifully imperfect heart of Nobita Nobi.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">BEAUTIFULLY, WONDERFULLY HUMAN</span>
        <h1>
          Meet Nobita<span className="brand-dot">.</span>
        </h1>
        <p>
          Not the strongest. Not the smartest.
          <br />
          But a heart you’ll never forget.
        </p>
      </section>
      <section className="about-story content-section">
        <figure className="about-image">
          <img src={nobita.url} alt="An excited Nobita setting off on an adventure" />
          <figcaption>A world of adventures starts with a little imagination.</figcaption>
        </figure>
        <div className="about-copy">
          <span className="eyebrow">THE BOY BEHIND THE GLASSES</span>
          <h2>
            A little imperfect.
            <br />
            Entirely lovable.
          </h2>
          <p>
            Nobita Nobi is the boy who oversleeps, loses his homework, and dreams bigger than the
            world expects him to. He isn’t a perfect hero—and that’s exactly why he feels so
            familiar.
          </p>
          <p>
            Behind the tears and the daydreams is someone who cares deeply. He stands by his
            friends, feels for others, and keeps finding the courage to try again.
          </p>
          <p>
            With Doraemon by his side, an ordinary afternoon can become an extraordinary adventure.
            But Nobita’s real magic has always been his heart.
          </p>
          <Button variant="adventure" asChild>
            <Link to="/friends">
              Meet the friends by his side <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="qualities-section content-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE LITTLE THINGS THAT MATTER</span>
            <h2>So much more than a daydreamer.</h2>
          </div>
        </div>
        <div className="quality-grid">
          {[
            {
              icon: Heart,
              name: "A kind heart",
              text: "He sees the good in people, even when they don’t see it in themselves.",
            },
            {
              icon: CloudSun,
              name: "A vivid imagination",
              text: "To Nobita, the ordinary is just an adventure waiting to happen.",
            },
            {
              icon: Sprout,
              name: "Quiet courage",
              text: "Being afraid doesn’t stop him from showing up for the people he loves.",
            },
            {
              icon: Glasses,
              name: "Unapologetically himself",
              text: "A reminder that we don’t have to be perfect to be worthy of friendship.",
            },
          ].map(({ icon: Icon, name, text }) => (
            <article className="quality-item" key={name}>
              <Icon />
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <KindnessNote />
      </section>
    </>
  );
}
