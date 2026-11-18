import type { MouseEvent, ReactNode } from "react";
import { cn } from "../lib/utils";
import { Button } from "../ui/button";
import { Collapse } from "../ui/collapse";
import { Icon } from "../ui/icon";
import { LinkSpecimen } from "../ui/link-specimen";
import { watchedNow } from "../watch/statuses";
import { useWatching } from "../watch/watching";
import { type Handoff, useComposing, useLastLink } from "./composing";
import type { SecretLink } from "./seal-and-send";

/*
 * The composer's floor on a phone, and the whole reason the phone layout is three
 * bands rather than one page.
 *
 * Tapping the note raises a keyboard that eats about 336 of 844 points, and below
 * the field is exactly where it lands. A straight translation of the desk layout
 * would therefore hide the affordances and the action the moment the sender starts
 * working. So they live here, pinned directly above the keyboard in the bottom
 * third where a thumb already rests.
 *
 * It is a flex sibling of the scroll region, never an overlay. An overlay can end
 * up sitting on top of a row's own remove button, and a fix that covers the control
 * it was helping is not a fix.
 *
 * It stays put while the sender scrolls down to read how the product works, rather
 * than appearing and disappearing by context. Reach is the only kind of difference
 * a phone earns itself on; a control that comes and goes invents a second one.
 */

const SHARE_LABEL: Record<Handoff, string> = {
  copied: "Link copied",
  idle: "Share the link",
  shared: "Shared",
};

/* A control in the bar must not pull the caret out of the field being typed into:
 * that lowers the keyboard, and the layout jumps twice for a press that was never
 * about focus. Adding a login is the one exception, and it takes focus deliberately,
 * into the field it just made. */
function keepCaret(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
}

const BAND =
  "relative shrink-0 border-hairline border-t bg-surface-sunken px-5 md:hidden";

/*
 * What sits under the action, in each of its readings, in one grid cell so the
 * bar never changes height for a sentence.
 */
function Under({
  reading,
  children,
}: {
  reading: "compose" | "ready" | "none";
  children: Record<"compose" | "ready", ReactNode>;
}) {
  return (
    <div className="mt-1.5 grid">
      {(["compose", "ready"] as const).map((key) => (
        <div
          aria-hidden={key !== reading}
          className={cn(
            "col-start-1 row-start-1 transition-opacity duration-[var(--duration-quick)] motion-reduce:transition-none",
            key === reading ? "opacity-100" : "pointer-events-none opacity-0"
          )}
          inert={key !== reading}
          key={key}
        >
          {children[key]}
        </div>
      ))}
    </div>
  );
}

/*
 * There is nothing to drag on a phone, so there is no armed state and no drop
 * prompt. What the desk's drop zone really said is that files are welcome and
 * this is where they land, and here that is carried by the attach affordance
 * being permanently in reach. It opens this device's own picker, which is where
 * the photos are: a screenshot of a config is a file like any other.
 *
 * The row gives its height to the action once that is pressed, because the press
 * has decided what it is sealing: a part added after that decision would be the
 * sender watching a row arrive and then not be in the secret.
 */
function Parts({ held }: { held: boolean }) {
  const { addPair, affordances, pair, pickFiles } = useComposing();

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-[var(--duration-stretch)] motion-reduce:transition-none",
        held
          ? "grid-rows-[0fr] opacity-0 ease-[var(--ease-out-quick)]"
          : "grid-rows-[1fr] opacity-100 ease-[var(--ease-in-out-soft)]"
      )}
      inert={held}
    >
      <div className="-mx-3 flex min-h-0 items-center overflow-hidden pb-2">
        <Collapse axis="inline" enter={false} open={pair === null}>
          <Button
            className="gap-1.5 px-3"
            onClick={addPair}
            onMouseDown={keepCaret}
            ref={affordances.pairOnPhone}
            size="tap"
            variant="ghost"
          >
            <Icon name="plus" size={12} />
            Add a username and password
          </Button>
        </Collapse>
        <Button
          className="gap-1.5 px-3"
          onClick={pickFiles}
          onMouseDown={keepCaret}
          ref={affordances.attachOnPhone}
          size="tap"
          variant="ghost"
        >
          <Icon name="plus" size={12} />
          Attach a file
        </Button>
      </div>
    </div>
  );
}

/* The link, drawn across the filled action, with Share where Create link was. */
function Held({ link, dead }: { link: SecretLink; dead: boolean }) {
  const { handoff, sendAnother, shareLink } = useComposing();

  return (
    <div
      className={cn(
        "ss-stretch-draw col-start-1 row-start-1 grid w-0 min-w-full grid-rows-[1fr] rounded-control border bg-surface transition-colors duration-[var(--duration-settle)] motion-reduce:transition-none",
        dead ? "border-hairline" : "border-accent/40"
      )}
    >
      <div className="flex min-h-0 flex-col gap-4 overflow-hidden p-4">
        <LinkSpecimen
          className="[&_p]:text-[15px]"
          tone={dead ? "gone" : "keyed"}
          value={link.shown}
        />
        <div className="ss-stretch-pop mt-auto">
          {dead ? (
            <Button
              className="w-full"
              onClick={sendAnother}
              size="touch"
              variant="secondary"
            >
              Send another
            </Button>
          ) : (
            /* The label is what the press managed to do, which is not
             * always what it offered: shareLink in composing.tsx has the
             * three answers. */
            <Button className="w-full gap-2" onClick={shareLink} size="touch">
              <Icon name={handoff === "idle" ? "share" : "check"} size={16} />
              {SHARE_LABEL[handoff]}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

/*
 * The bar holds the action from the first keystroke to the link. The action is
 * already full width, so when it is pressed it stretches the only way left, up:
 * the row of affordances gives it their height, it fills while the browser
 * encrypts, and when it is full the link is drawn across it, under the thumb,
 * with Share where Create link was. The page above closes the field at the same
 * time (see Envelope), so what was written sinks toward the action it went into.
 *
 * Once the link is dead it stays, struck through, and Send another takes the
 * place Share had. The burn sits under the primary at a tenth of its weight, in
 * the single most pressable place on a phone: weight and width do the separating,
 * and what stands between a misfire and a destroyed secret is the dialog. Not
 * once the secret has been posted to a channel, because its controls are the
 * private message under the post, and two places to burn one secret is one
 * place too many.
 */
export function PhoneBar() {
  const { canSend, locking, posted, send, sendAnother, slack, stage } =
    useComposing();
  const { askToBurn, statusOf } = useWatching();
  const link = useLastLink();

  const sent = stage === "sent" && link !== null;
  const held = locking || sent;
  const dead = sent && (statusOf(link.id)?.status ?? "sealed") !== "sealed";

  /* The action names where it is going, when the sender told us where that is. */
  const said = slack ? `Send to #${slack.channelName}` : "Create link";
  const primary = held ? "Locking…" : said;

  let under: "compose" | "ready" | "none" = "compose";
  if (dead) {
    under = "none";
  } else if (sent) {
    under = "ready";
  }

  return (
    <div className={`${BAND} pt-2.5 pb-6`}>
      <Parts held={held} />

      {/* The action, and the place the link sits once it has been made, in one
       * cell. The action rises first, so the link is drawn into room that is
       * already there. */}
      <div
        className={cn(
          "grid transition-[min-height] duration-[var(--duration-stretch)] motion-reduce:transition-none",
          held
            ? "min-h-[188px] ease-[var(--ease-out-quick)]"
            : "min-h-0 ease-[var(--ease-in-out-soft)]"
        )}
      >
        <div
          className={cn(
            "col-start-1 row-start-1 flex transition-opacity duration-[var(--duration-quick)] motion-reduce:transition-none",
            sent ? "pointer-events-none opacity-0 delay-[500ms]" : "opacity-100"
          )}
          inert={sent}
        >
          {/* Full width, so the label can grow into naming a channel without
           * moving anything: there is nothing beside it to push. */}
          <Button
            busy={held}
            className="relative w-full overflow-hidden"
            disabled={!canSend}
            onClick={send}
            onMouseDown={keepCaret}
            size="touch"
          >
            {held ? (
              <span
                aria-hidden="true"
                className="ss-stretch-fill absolute inset-0 bg-accent-hover"
              />
            ) : null}
            <span className="relative">{primary}</span>
          </Button>
        </div>

        {sent ? <Held dead={dead} link={link} /> : null}
      </div>

      <Under reading={under}>
        {{
          compose: (
            /* The one line from the introduction that is still true while the
             * sender is typing, kept where they will read it last. */
            <p className="py-[13px] text-center font-sans text-ink-faint text-small">
              Locked in this browser before it leaves
            </p>
          ),
          ready: (
            <div className="flex items-center justify-center gap-2">
              <Button onClick={sendAnother} size="tap" variant="ghost">
                Send another
              </Button>
              {link && !posted ? (
                <Button
                  onClick={() => askToBurn(watchedNow(link))}
                  size="tap"
                  variant="ghost"
                >
                  Burn it now
                </Button>
              ) : null}
            </div>
          ),
        }}
      </Under>
    </div>
  );
}
