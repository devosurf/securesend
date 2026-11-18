import type { ReactNode, Ref } from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Collapse, type CollapseAxis } from "./collapse";
import type { Density } from "./density";
import { Icon } from "./icon";

/*
 * The strip along the bottom of the create surface: how the envelope is sealed
 * and sent, plus the action that sends it.
 *
 * One setting, and only one, plus the seal. Strict one-time is the only mode, so a
 * "burn after reading" toggle would have nothing to switch to, and a toggle whose
 * off state does not exist is the create surface lying about the one promise the
 * whole product is built on. What is here instead is the setting that genuinely
 * has two states: whether the envelope also asks for a password before it opens.
 *
 * The password affordance spends itself, exactly like the credentials affordance
 * on the create surface: click it and it collapses sideways on the same 260ms
 * while the row it made opens above. There is never a second password, so the
 * button has nothing left to offer once one exists, and the row's own remove
 * control is what brings it back.
 *
 * Why the affordance is here and the field is not: the letter's contents grow
 * downward from the top of the panel, and the seal grows upward from the bottom. A
 * password is not part of what the recipient receives, it is what the envelope is
 * locked with, so it belongs on this ground rather than on the same lines as the
 * note and the login.
 *
 * The action arrives as a node so the screen keeps its own navigation, and it is
 * optional, because on a phone the action is not here. There the thing that sends
 * the secret is pinned in the bar where a thumb rests, and this strip keeps only
 * the settings that ride along with it.
 *
 * `quiet` is the settings going non-negotiable once the secret is being locked. It
 * dims and stops taking input, but the action beside it stays at full strength,
 * because that is the part that is still working.
 *
 * `stretched` is the strip handing itself to the action: the settings close
 * sideways and the action grows across the whole strip, which is how Create link
 * becomes the place the link sits. The action is pushed right by an auto margin
 * and grows by its flex factor, which animates, so it grows from where it stands
 * rather than jumping to the left edge.
 *
 * `density="touch"` gives both settings a finger-sized target without giving them
 * any more voice: padding grows, type does not, and a negative margin keeps the
 * strip at the height it has on a desk.
 *
 * At touch the two settings also stack, and that is a width fact rather than a
 * taste one. The password affordance is about 180px and the envelope is 350 wide
 * at 390, so a wide expiry control beside it overflows the panel and clips the
 * affordance's own label to "Ask for a pass". They stack rather than the label
 * shortening, because the strip is the one place a sender is told a password is
 * even possible, and an abbreviated control is a control that looks broken.
 *
 * The expiry control arrives as a node for the same reason the action does: the
 * chosen value is state, and state belongs to the screen. The plain text fallback
 * this slot once had is gone, because a strip that can render a label nothing can
 * change is a strip that can lie about being a setting.
 */

/* The stacking is the width fact above, so at `responsive` it is a media query
 * rather than a decision: this strip is in the homepage's first paint, which is
 * rendered to HTML at build time, before there is a screen to measure. */
const SETTINGS: Record<Density, string> = {
  default: "items-center",
  responsive:
    "-mx-1 -my-2 min-w-0 flex-col items-start md:mx-0 md:my-0 md:flex-row md:items-center",
  touch: "-mx-1 -my-2 min-w-0 flex-col items-start",
};

/* The affordance grows by padding only, so a thumb-sized target and a cursor-sized
 * one read at the same weight. `tap` is the cva size below the desk width, and this
 * is the desk half undoing it. */
const AT_DESK = "md:px-3 md:py-1.5 md:text-[11.5px]";

/* How the settings close when the strip is stretched: both ways at once, because
 * at a desk they sit beside the action and on a phone they stack above it. */
const SHUT = {
  open: "grid-cols-[1fr] grid-rows-[1fr]",
  shut: "grid-cols-[0fr] grid-rows-[0fr]",
};

/** Which way the spent affordance goes, which is the way the strip runs. */
const SPEND: Record<Density, CollapseAxis> = {
  default: "inline",
  responsive: "responsive",
  touch: "block",
};

export function OptionsRow({
  expiry,
  passwordSet = false,
  onAddPassword,
  addPasswordRef,
  action,
  quiet = false,
  stretched = false,
  density = "default",
  className,
}: {
  /** The expiry control. See above: this slot never holds dead text. */
  expiry: ReactNode;
  /** True once a password row exists above this strip: the affordance is spent. */
  passwordSet?: boolean;
  onAddPassword?: () => void;
  /* So a surface that removes the password row can hand focus back to the
   * affordance it came from. Without it the screen has to find this button in the
   * DOM by the words on it, which is a screen reaching into shared UI. */
  addPasswordRef?: Ref<HTMLButtonElement> | undefined;
  action?: ReactNode;
  quiet?: boolean;
  stretched?: boolean;
  density?: Density;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center border-t bg-surface-sunken transition-[padding,border-color,column-gap] duration-[var(--duration-stretch)] ease-[var(--ease-out-quick)] motion-reduce:transition-none",
        stretched
          ? "gap-0 border-transparent p-0"
          : "gap-4 border-hairline px-3.5 py-2.5",
        className
      )}
    >
      {/* Closed by hand rather than by Collapse, because Collapse clips what it
       * holds even while it is open, and the expiry menu hangs out of this strip.
       * It clips only once it is closing, behind a fade that has already begun. */}
      <div
        className={cn(
          "grid min-w-0 transition-[grid-template-columns,grid-template-rows] duration-[var(--duration-stretch)] motion-reduce:transition-none",
          stretched ? SHUT.shut : SHUT.open
        )}
      >
        <div
          className={cn(
            "flex min-h-0 min-w-0 gap-1 transition-opacity motion-reduce:transition-none",
            stretched
              ? "overflow-hidden opacity-0 duration-[var(--duration-instant)]"
              : "opacity-100 delay-[var(--duration-quick)] duration-[var(--duration-quick)]",
            quiet && "pointer-events-none opacity-40",
            SETTINGS[density]
          )}
          inert={stretched}
        >
          {expiry}
          {/* enter={false}: on a screen that loads with no password set, the button
           * was always there and has no arrival to explain. The slot spends itself in
           * whichever direction this strip runs, so a stacked one loses a line rather
           * than emptying one. */}
          <Collapse axis={SPEND[density]} enter={false} open={!passwordSet}>
            <Button
              className={cn(
                "gap-1.5 whitespace-nowrap",
                density === "responsive" && AT_DESK
              )}
              onClick={onAddPassword}
              ref={addPasswordRef}
              size={density === "default" ? "sm" : "tap"}
              variant="ghost"
            >
              <Icon name="lock" size={12} />
              Ask for a password
            </Button>
          </Collapse>
        </div>
      </div>
      <div
        className={cn(
          "ml-auto flex min-w-0 basis-auto justify-end transition-[flex-grow] duration-[var(--duration-stretch)] motion-reduce:transition-none",
          stretched
            ? "grow ease-[var(--ease-out-quick)]"
            : "grow-0 ease-[var(--ease-in-out-soft)]"
        )}
      >
        {action}
      </div>
    </div>
  );
}
