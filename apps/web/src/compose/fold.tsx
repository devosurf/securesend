import { type ReactNode, useState } from "react";
import { cn } from "../lib/utils";
import { Collapse } from "../ui/collapse";
import { useWatching } from "../watch/watching";
import { useComposing, useLastLink } from "./composing";
import { Envelope } from "./envelope";
import { PostedReceipt, Receipt, tombstone } from "./receipt";

/*
 * The fold: the headline, the envelope under it, and what the envelope becomes.
 *
 * Creating a link never leaves this screen. The headline stays where it is, the
 * sentence under it changes to say what just happened, the composer turns into
 * the link (see Envelope), and the receipt opens beneath. Nothing is swapped out
 * whole, so the eye that was on the button is already on the link.
 *
 * The 760px floor is what lets every part a sender adds grow downward into room
 * that was already there, so nothing above the new part ever moves. On a phone
 * that room does not exist, so the introduction hands over its own height
 * instead: it explains the screen to somebody who has not begun, and the moment
 * the caret lands they have begun. It comes back once the link is made, because
 * the keyboard has gone and the sentence under the headline is now the news.
 *
 * Both create surfaces wear it: the homepage, and /new for a sender who came from
 * Slack. `children` is what the homepage keeps under the envelope while there is
 * no link on screen, which is this device's memory of what it sent before.
 */

type Reading = "compose" | "ready" | "posted" | "dead";

/*
 * The sentence under the headline, in each of its readings, in one grid cell so
 * the cell is as tall as the tallest and the headline never moves. The reading
 * arriving plays the advance and the one it replaced recedes. The compose
 * reading is there in the first paint and has no arrival to explain.
 */
function Said({
  reading,
  children,
}: {
  reading: Reading;
  children: Record<Reading, ReactNode>;
}) {
  const [now, setNow] = useState(reading);
  const [left, setLeft] = useState<Reading | null>(null);
  if (reading !== now) {
    setLeft(now);
    setNow(reading);
  }

  const shown = (Object.keys(children) as Reading[]).filter(
    (key) => children[key] !== null
  );

  return (
    <div className="mx-auto mt-4 grid max-w-[480px] font-sans text-body text-ink-muted md:mt-7">
      {shown.map((key) => (
        <div
          aria-hidden={key !== reading}
          className={cn(
            "col-start-1 row-start-1",
            key === reading && left !== null && "ss-advance-in",
            key !== reading && "pointer-events-none",
            key !== reading && (key === left ? "ss-advance-out" : "opacity-0")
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

export function Fold({ children }: { children?: ReactNode }) {
  const { posted, slack, stage, started } = useComposing();
  const link = useLastLink();
  const { statusOf } = useWatching();

  const sent = stage === "sent" && link !== null;
  const watched = link ? statusOf(link.id) : undefined;
  const settled =
    sent && watched && watched.status !== "sealed" ? watched : null;

  let reading: Reading = "compose";
  if (settled) {
    reading = "dead";
  } else if (sent) {
    reading = posted ? "posted" : "ready";
  }

  const said = settled ? tombstone(settled.status) : null;

  return (
    <div className="px-5 pt-8 md:min-h-[760px] md:px-6 md:pt-[84px]">
      <div className="flex flex-col items-center">
        <Collapse className="w-full" enter={false} open={!started || sent}>
          <div className="mx-auto max-w-[760px] pb-8 text-center md:pb-0">
            <h1 className="text-balance font-display text-display-sm text-ink-strong md:text-display">
              Send a secret
              <br />
              that <span className="text-accent">disappears.</span>
            </h1>

            <Said reading={reading}>
              {{
                compose: (
                  <p>
                    Type it, paste it, or{" "}
                    <span className="md:hidden">add a file.</span>
                    <span className="hidden md:inline">
                      drop a file in. It's locked in this browser before it goes
                      anywhere.
                    </span>
                  </p>
                ),
                dead: said ? (
                  <div>
                    <h2 className="inline text-ink">{said.heading}</h2>{" "}
                    {said.body}
                  </div>
                ) : null,
                posted:
                  link && slack ? (
                    <div>
                      <h2 className="inline text-ink">
                        Posted to #{slack.channelName}.
                      </h2>{" "}
                      The secret itself never went through Slack. Only the
                      finished link did.
                    </div>
                  ) : null,
                ready: link ? (
                  <div>
                    <h2 className="inline text-ink">Your link is ready.</h2>{" "}
                    <span className="hidden md:inline">
                      Send it however you normally talk to them.
                    </span>
                    <span className="md:hidden">
                      It has to arrive whole, because the part after the hash is
                      the key.
                    </span>
                  </div>
                ) : null,
              }}
            </Said>
          </div>
        </Collapse>

        <Envelope />

        <div className="w-full max-w-[620px]">
          <Collapse open={sent}>
            {posted ? <PostedReceipt /> : <Receipt />}
          </Collapse>
          {children ? (
            <Collapse enter={false} open={!sent}>
              {children}
            </Collapse>
          ) : null}
        </div>
      </div>
    </div>
  );
}
