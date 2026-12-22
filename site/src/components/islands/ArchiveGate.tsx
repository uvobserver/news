import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { claimPaymentRedirect, countMeteredRead, getAccess, grantAccess } from '../../lib/access';
import { PAYWALL_COPY as COPY, STRIPE_PAY_WHAT_YOU_WANT_URL } from '../../data/paywall';
import { SUBSTACK_SUBSCRIBE_ACTION } from '../../lib/links';

type Props =
  | { mode: 'story'; storyId: string; free: boolean }
  | { mode: 'archive' }
  | { mode: 'claim' };

type View = { kind: 'none' } | { kind: 'meter'; n: number; total: number } | { kind: 'gate' };

/**
 * The pay-if-you-want gate. Renders nothing on the server; on load it decides from the reader's
 * browser whether to show a meter note, the gate, or nothing.
 * - story: free stories pass; others use the meter, then show the gate over the page.
 * - archive: the list's first 12 cards stay clear; the gate is pinned to the bottom of the window.
 * - claim: only picks up the ?archive=paid return from Stripe (used on every page).
 */
export function ArchiveGate(props: Props) {
  const [view, setView] = useState<View>({ kind: 'none' });

  useEffect(() => {
    claimPaymentRedirect();
    if (props.mode === 'claim' || getAccess()) return;
    if (props.mode === 'archive') {
      // site.css blurs every card after ARCHIVE_PREVIEW_COUNT (12) while this class is set.
      document.documentElement.classList.add('is-archive-gated');
      setView({ kind: 'gate' });
      return;
    }
    if (props.free) return;
    const meter = countMeteredRead(props.storyId);
    if (meter) setView({ kind: 'meter', ...meter });
    else {
      document.documentElement.classList.add('is-gated');
      setView({ kind: 'gate' });
    }
  }, []);

  if (view.kind === 'none') return null;
  if (view.kind === 'meter') {
    return (
      <p className="gateMeter noprint">
        {COPY.meter.replace('{n}', String(view.n)).replace('{total}', String(view.total))}
      </p>
    );
  }
  const unlock = () => { grantAccess('free'); setView({ kind: 'none' }); };
  return <GatePanel overlay={props.mode === 'story'} onFree={unlock} />;
}

function GatePanel({ overlay, onFree }: { overlay: boolean; onFree: () => void }) {
  const headRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (overlay) headRef.current?.focus(); }, [overlay]);

  const panel = (
    <section className={`gate${overlay ? ' gate--overlay' : ''} noprint`} aria-labelledby="gate-head" role={overlay ? 'dialog' : undefined} aria-modal={overlay || undefined}>
      <div className="gate__kicker">{COPY.kicker}</div>
      <h2 className="gate__head" id="gate-head" tabIndex={-1} ref={headRef}>{COPY.headline}</h2>
      <p className="gate__body">{overlay ? COPY.storyBody : COPY.archiveBody}</p>
      <div className="gate__actions">
        {STRIPE_PAY_WHAT_YOU_WANT_URL
          ? <a className="gate__pay" href={STRIPE_PAY_WHAT_YOU_WANT_URL}>{COPY.payButton}</a>
          : <span className="gate__pay is-unavailable" aria-disabled="true" title={COPY.payUnavailable}>{COPY.payButton}</span>}
        <button type="button" className="gate__free" onClick={onFree}>{COPY.freeButton}</button>
      </div>
      <EmailSignup />
      {overlay && <a className="gate__back" href="/">{COPY.backLink}</a>}
    </section>
  );
  return overlay ? <div className="gateScrim">{panel}</div> : panel;
}

/** Optional Substack signup, posted into a hidden frame so the reader stays on the page. */
function EmailSignup() {
  const [done, setDone] = useState(false);
  const onSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    if (!e.currentTarget.checkValidity()) return;
    setTimeout(() => setDone(true), 0);
  };
  return (
    <div className="gate__email">
      <iframe name="gate-substack" title="Newsletter signup" hidden />
      {done
        ? <p className="gate__emailDone">{COPY.emailDone}</p>
        : (
          <form action={SUBSTACK_SUBSCRIBE_ACTION} method="post" target="gate-substack" onSubmit={onSubmit}>
            <label htmlFor="gate-email">{COPY.emailLabel}</label>
            <div className="gate__emailRow">
              <input id="gate-email" type="email" name="email" required placeholder="you@example.com" />
              <button type="submit">{COPY.emailButton}</button>
            </div>
          </form>
        )}
    </div>
  );
}
