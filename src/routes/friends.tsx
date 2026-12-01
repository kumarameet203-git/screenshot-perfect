import { createFileRoute } from "@tanstack/react-router";
import { FriendGrid, KindnessNote } from "@/components/world-experiences";
import { pageHead } from "@/lib/world";
export const Route = createFileRoute("/friends")({
  head: () =>
    pageHead(
      "The gang",
      "Meet Doraemon, Shizuka, Gian, and Suneo—the friends who make Nobita’s world unforgettable.",
    ),
  component: Friends,
});
function Friends() {
  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">FIVE FRIENDS. A MILLION MEMORIES.</span>
        <h1>
          Life is better
          <br />
          with the gang<span className="brand-dot">.</span>
        </h1>
        <p>
          From the empty lot to the ends of the universe,
          <br />
          the best part of every adventure is who’s beside you.
        </p>
      </section>
      <section className="content-section friends-page">
        <FriendGrid detailed />
        <div className="friendship-quote">
          <span>“</span>
          <h2>
            We don’t have to be alike
            <br />
            to belong together.
          </h2>
          <p>Here’s to the friends who turn ordinary days into the ones we remember.</p>
        </div>
        <KindnessNote />
      </section>
    </>
  );
}
