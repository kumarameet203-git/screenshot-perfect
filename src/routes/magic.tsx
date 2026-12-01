import { createFileRoute } from "@tanstack/react-router";
import { Pocket } from "@/components/world-experiences";
import { pageHead } from "@/lib/world";
export const Route = createFileRoute("/magic")({
  head: () =>
    pageHead(
      "A little magic",
      "Open Doraemon-inspired daydreams with the Anywhere Door, Take-copter, and Time Machine.",
    ),
  component: Magic,
});
function Magic() {
  return (
    <>
      <section className="page-intro magic-intro">
        <span className="eyebrow">STRAIGHT FROM THE FOUR-DIMENSIONAL POCKET</span>
        <h1>
          A little magic<span className="brand-dot">.</span>
          <br />A lot of possibility.
        </h1>
        <p>
          The world is bigger than your worries.
          <br />
          Let’s see where a little imagination can take you.
        </p>
      </section>
      <section className="content-section magic-page">
        <Pocket />
      </section>
    </>
  );
}
