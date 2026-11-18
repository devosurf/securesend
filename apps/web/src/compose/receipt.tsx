import type { ReactNode } from "react";
import { useAtDesk } from "../lib/lane";
import { cn } from "../lib/utils";
import type { SlackContext } from "../slack/payload";
import { Button, buttonVariants } from "../ui/button";
import { Collapse } from "../ui/collapse";
import { Icon, type IconName } from "../ui/icon";
import { Panel } from "../ui/panel";
import { type Kind, watchedNow } from "../watch/statuses";
import { useWatching } from "../watch/watching";
import { spokenExpiry, useComposing, useLastLink } from "./composing";

/*
 * The receipt: what sits under the link once the composer has become it.
 *
 * The link itself is in the panel, where Create link was (see Slab in
 * envelope.tsx), and the sentence saying it is ready replaces the one under the
 * headline (see fold.tsx). What is left is here: how long it lives, the caveat,
 * and the two things a sender can still do.
 *
 * It stops being a handoff and becomes the start of a short relationship, because
 * this device now holds the management token: it can watch the secret and it can
 * kill it. The likeliest moment in the whole product that anybody burns a secret is
 * the three seconds after pasting a link into the wrong channel, right now, on the
 * screen they are already staring at, with the wrong window still open behind it.
 * So the burn is here and not only in the history.
 *
 * Once the link is dead all of it closes. The link stays in the panel, struck
 * through, and Send another is the one control left.
 */

/*
 * What the screen says once the link is no longer live.
 *
 * The burn is the case this exists for. The other two are the burn losing a race,
 * which is reachable and is the only way this receipt ever hears about them:
 * somebody read the secret in the seconds before the press, or its clock ran out
 * first. Both are honest and neither is a failure to apologise for, so they take
 * the same composition with the heading telling the truth.
 */
export function tombstone(status: Kind): { body: string; heading: string } {
  if (status === "used") {
    return {
      body: "Somebody got to it before your burn did, so there was nothing left to destroy. Either way the link is dead now.",
      heading: "It had already been used.",
    };
  }
  if (status === "expired") {
    return {
      body: "The clock ran out before anybody used it, so there was nothing left to burn. Send a fresh one if they still need it.",
      heading: "It had already expired.",
    };
  }

  return {
    body: "Nobody opened it, and nobody can now. Send a fresh one if they still need it.",
    heading: "You burned it.",
  };
}

function Semantic({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 font-sans text-ink-muted text-small">
      <Icon className="mt-0.5 shrink-0 text-ink-faint" name={icon} />
      {children}
    </p>
  );
}

/* Time, in the one colour that means time. */
function TimeFact() {
  const { expiry } = useComposing();

  return (
    <p className="flex items-start gap-2 font-sans text-small text-warn">
      <Icon className="mt-0.5 shrink-0" name="clock" />
      Opens once. Gone in {spokenExpiry(expiry)}.
    </p>
  );
}

/* The whole feature's cost, and it only appears when the sender took the option.
 * Body, not small: this is not a footnote to the link, it is the second half of
 * the same job. */
function SealPanel() {
  const { seal } = useComposing();

  if (!seal) {
    return null;
  }

  return (
    <Panel className="mt-4 bg-surface-sunken px-4 py-4 md:px-5 md:py-5">
      <h2 className="font-sans font-semibold text-body text-ink">
        Send the password separately.
      </h2>
      <p className="mt-2 font-sans text-body text-ink-muted md:mt-2.5">
        A link and its password in one message is one message that opens the
        secret.
        <span className="hidden md:inline">
          {" "}
          Say it out loud, text it, use a different app. Anything that isn't the
          message carrying the link.
        </span>
        <span className="md:hidden"> Use a different app.</span>
      </p>
    </Panel>
  );
}

export function Receipt() {
  const { seal, sendAnother } = useComposing();
  const link = useLastLink();
  const { askToBurn, statusOf, trouble } = useWatching();

  if (!link) {
    return null;
  }

  /* This device only ever hears about its own fresh secret through a burn, so a row
   * that is not sealed is the answer to a press that happened a moment ago. */
  const watched = statusOf(link.id);
  const settled = watched && watched.status !== "sealed" ? watched : null;

  return (
    <div>
      <Collapse enter={false} open={settled === null}>
        <SealPanel />

        <div className="flex flex-col gap-4 pt-4 md:flex-row md:items-start md:justify-between md:gap-6">
          <div className="flex flex-col items-center gap-2 md:items-start md:pl-1">
            <TimeFact />
            {seal ? (
              <Semantic icon="lock">
                They'll need the password before it opens.
              </Semantic>
            ) : null}
            <Semantic icon="eye">
              Anyone holding the whole link can open it.
            </Semantic>
          </div>

          {/* On a phone both are in the bar instead, within the same reach as the
           * share they sit under. */}
          <div className="hidden shrink-0 items-center gap-1 md:flex">
            <Button onClick={sendAnother} size="sm" variant="secondary">
              Send another
            </Button>
            <Button
              className="whitespace-nowrap"
              onClick={() => askToBurn(watchedNow(link))}
              size="sm"
              variant="ghost"
            >
              Burn it now
            </Button>
          </div>
        </div>

        {/* The one sentence that explains where the next visit's status list came
         * from. There is no management URL, no email and no account, so if this
         * sentence is not here the list arrives out of nowhere. */}
        <p className="pt-5 text-center font-sans text-ink-faint text-small md:pl-1 md:text-left">
          This device is watching it. Come back here to see when it's opened, or
          burn it early.
        </p>
      </Collapse>

      {/* A burn that did not happen. Nothing was destroyed, which is the whole
       * content of the sentence, so it is said once and quietly. */}
      <Collapse open={trouble}>
        <p className="pt-4 font-sans text-ink-faint text-small md:pl-1">
          That didn't go through, so the secret is still sealed. Try again in a
          moment.
        </p>
      </Collapse>
    </div>
  );
}

/**
 * The way back into the channel the sender walked out of.
 *
 * `slack://channel` focuses the Slack client on this exact conversation. It opens
 * a client rather than a tab, so like a mailto it does not wear OUTBOUND: a
 * `target="_blank"` on a scheme the browser hands straight off leaves an empty
 * window behind on some of them.
 */
function slackChannel({ channelId, teamId }: SlackContext): string {
  return `slack://channel?team=${encodeURIComponent(teamId)}&id=${encodeURIComponent(channelId)}`;
}

/*
 * The receipt for a secret that is already in a channel.
 *
 * Everything here is in the past tense, and that is the whole design of it: both
 * messages went up as part of the press, so by the time this paints the channel
 * has held them for a third of a second. Nothing on this screen is waiting on the
 * sender, and nothing on it may read as pending.
 *
 * No burn and no "this device is watching it". The controls for this secret are
 * the private message under the post, where the sender is about to be, and two
 * places to destroy one secret is one place too many. The tab gets an explicit
 * blessing to close instead, because it cannot close itself and cannot hand focus
 * back to Slack, and a receipt that leaves that unsaid leaves a window open with a
 * secret's own link in it.
 */
export function PostedReceipt() {
  const { seal, slack } = useComposing();
  const atDesk = useAtDesk();

  if (!slack) {
    return null;
  }

  return (
    <div>
      <SealPanel />

      <div className="flex flex-col gap-2 pt-4 md:pl-1">
        <TimeFact />
        {seal ? (
          <Semantic icon="lock">
            They'll need the password before it opens.
          </Semantic>
        ) : null}
        {/* The caveat, owed to a sender who has just widened the audience from one
         * person to a room: the link is the key, and the channel now holds it. */}
        <Semantic icon="eye">
          Anyone in #{slack.channelName} can open it. The first one to click
          gets it.
        </Semantic>
      </div>

      <div className="mt-8 border-hairline border-t pt-5 md:mt-9">
        <p className="pb-5 font-sans text-ink-muted text-small">
          The controls are already under the post, and only you can see them.
          Extend it there, or burn it early.
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          {/* An anchor wearing the button, not a button that navigates: this is a
           * destination, and the look is shared through buttonVariants precisely
           * so a destination never has to pretend to be a control. */}
          <a
            className={cn(
              buttonVariants({
                size: atDesk ? "sm" : "tap",
                variant: "secondary",
              }),
              "gap-2"
            )}
            href={slackChannel(slack)}
          >
            Open #{slack.channelName} in Slack
            <Icon name="arrow-right" size={13} />
          </a>

          <p className="font-sans text-ink-muted text-small">
            Or close this tab. Nothing here is waiting on you.
          </p>
        </div>
      </div>
    </div>
  );
}
