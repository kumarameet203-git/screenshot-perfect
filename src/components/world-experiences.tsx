import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  Clock3,
  DoorOpen,
  Heart,
  Mail,
  Mic2,
  Music2,
  Sparkles,
  Wind,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { friends, nextNote, notes, wonders } from "@/lib/world";
const icons = {
  bell: Bell,
  music: Music2,
  mic: Mic2,
  sparkles: Sparkles,
  door: DoorOpen,
  wind: Wind,
  clock: Clock3,
};
export function FriendGrid({ detailed = false }: { detailed?: boolean }) {
  const [selected, setSelected] = useState<(typeof friends)[number] | null>(null);
  return (
    <>
      <div className="friend-grid">
        {friends.map((friend) => {
          const Icon = icons[friend.icon];
          return (
            <article className={`friend-card tone-${friend.tone}`} key={friend.name}>
              <div className="friend-emblem">
                <Icon size={32} strokeWidth={1.7} />
                <span className="emblem-spark">✦</span>
              </div>
              <h3>{friend.name}</h3>
              <p>{friend.label}</p>
              {detailed && <p className="friend-description">{friend.description}</p>}
              <Button
                variant="ghost"
                className="friend-action"
                onClick={() => setSelected(friend)}
                aria-label={`Meet ${friend.name}`}
              >
                <span>Meet {friend.name}</span>
                <ArrowRight size={17} />
              </Button>
            </article>
          );
        })}
      </div>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="story-dialog">
          <span className="dialog-symbol">
            <Heart />
          </span>
          <DialogTitle>{selected?.name}</DialogTitle>
          <DialogDescription>{selected?.description}</DialogDescription>
          <blockquote>“{selected?.quote}”</blockquote>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Pocket({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<(typeof wonders)[number] | null>(null);
  return (
    <>
      <div className="gadget-grid">
        {wonders.map((gadget) => {
          const Icon = icons[gadget.icon];
          return (
            <article key={gadget.name} className={`gadget-card tone-${gadget.color}`}>
              <div className="gadget-icon">
                <Icon size={42} strokeWidth={1.4} />
              </div>
              <h3>{gadget.name}</h3>
              <p>{gadget.text}</p>
              <Button variant="outline" onClick={() => setSelected(gadget)}>
                Try a little magic <ArrowRight size={16} />
              </Button>
            </article>
          );
        })}
      </div>
      {!compact && <KindnessNote />}
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="story-dialog">
          <span className="dialog-symbol">
            <Sparkles />
          </span>
          <DialogTitle>{selected?.name}</DialogTitle>
          <DialogDescription className="adventure-result">{selected?.result}</DialogDescription>
          <Button variant="adventure" onClick={() => setSelected(null)}>
            Back to the pocket <ArrowRight size={16} />
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function KindnessNote() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(0);
  return (
    <>
      <section className="kindness-band">
        <div className="letter-icon">
          <Mail size={36} />
          <Heart size={15} />
        </div>
        <div>
          <span className="eyebrow">A NOTE FOR YOUR DAY</span>
          <h2>A small reminder. Just for you.</h2>
          <p>Sometimes, a few kind words are all the magic we need.</p>
        </div>
        <Button variant="sunshine" onClick={() => setOpen(true)}>
          Open your note <ArrowRight size={16} />
        </Button>
      </section>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="story-dialog note-dialog">
          <span className="dialog-symbol">
            <Heart />
          </span>
          <DialogTitle>A little kindness from Nobita’s world</DialogTitle>
          <DialogDescription className="note-text">“{notes[note]}”</DialogDescription>
          <Button variant="adventure" onClick={() => setNote(nextNote(note))}>
            Another little reminder <Sparkles size={16} />
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  text,
  link,
}: {
  eyebrow: string;
  title: string;
  text: string;
  link?: { to: "/about" | "/friends" | "/magic"; label: string };
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {link && (
        <Button variant="link" asChild>
          <Link to={link.to}>
            {link.label}
            <ArrowRight size={17} />
          </Link>
        </Button>
      )}
    </div>
  );
}
