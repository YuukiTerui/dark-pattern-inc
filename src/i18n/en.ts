import type { Messages } from './ja'

export const en: Messages = {
  home: {
    tagline: 'We value your time.',
    taglineSub: "That's why we keep as much of it as possible.",
    servicesTitle: 'Our Services',
    trapmartDescription: 'The online store that wholeheartedly supports your impulse buys.',
    play: 'Play',
    comingSoon: 'Coming soon',
    otherLocale: '日本語',
  },
  intro: {
    mission: 'Mission',
    start: 'Start',
    privacyNote: 'The forms here are fake. Nothing you enter is sent or stored anywhere.',
  },
  frame: {
    mission: 'Mission',
    quit: 'Quit',
    fictional: 'Fictional site',
  },
  result: {
    achieved: 'Mission accomplished',
    pseudo: 'Mission accomplished... or so you thought',
    certifiedBefore: (service) => `${service} has certified you as`,
    certifiedAfter: '',
    lost: 'You lost',
    lostNothing: 'Nothing',
    hits: (hit, total) => `You fell for ${hit} of ${total} traps`,
    time: (time, target) => `Time ${time} (Watchlisted needs under ${target})`,
    receiptTitle: 'Your Receipt',
    receiptTotal: 'Total charged',
    noCharge: 'Nothing to charge. We are deeply disappointed.',
    answersTitle: 'The answers',
    answersHint: 'Tap a row to see how the trick works',
    hit: 'Fell for it',
    avoided: 'Dodged',
    flavor: 'Tricks to rush you',
    retry: 'Try again',
    share: 'Share result',
    shareText: (service, title, lost) => `${service} certified me as "${title}". I lost: ${lost}`,
    home: 'Back to top',
  },
  damageKinds: {
    money: 'Money',
    privacy: 'Privacy',
    time: 'Time & attention',
  },
  ranks: {
    S: { icon: '🚫', title: 'Watchlisted Customer' },
    A: { icon: '🛡️', title: 'Tough Customer' },
    B: { icon: '😏', title: 'Almost Ours' },
    C: { icon: '💳', title: 'Valued Customer' },
    D: { icon: '👑', title: 'VIP Member' },
  },
  patterns: {
    confirmshaming: {
      name: 'Confirmshaming',
      explanation:
        'Wording the "no" option to make you feel guilty for declining. Judge the choice by what it does, not by how it makes you feel.',
    },
    'trick-wording': {
      name: 'Trick wording',
      explanation:
        'Double negatives and confusing phrasing that make you pick the opposite of what you meant. Rephrase it as "checking this means..." to see through it.',
    },
    'visual-interference': {
      name: 'Visual interference',
      explanation:
        'Making the option they dislike small, faint, or easy to miss. The loudest button is the one they want you to press.',
    },
    preselection: {
      name: 'Preselection',
      explanation:
        'Choosing the option that benefits the company for you in advance. Defaults are set for their sake, not yours.',
    },
    'disguised-ads': {
      name: 'Disguised ads',
      explanation:
        'Ads dressed up as content or buttons. Look for the tiny "Ad" or "Sponsored" label.',
    },
    'sneaking-into-basket': {
      name: 'Sneak into basket',
      explanation:
        'Adding items or extras to your cart that you never asked for. Check your cart line by line before you pay.',
    },
    'hidden-costs': {
      name: 'Hidden costs',
      explanation:
        'Revealing fees only on the final screen, betting that you have come too far to back out now.',
    },
    'drip-pricing': {
      name: 'Drip pricing',
      explanation:
        'Adding charges bit by bit as you go. Compare the final total, not the price you saw first.',
    },
    'hidden-subscription': {
      name: 'Hidden subscription',
      explanation:
        'Disguising an auto-renewing subscription as a one-time purchase or free trial. The fine print next to "free" is always worth reading.',
    },
    'bait-and-switch': {
      name: 'Bait and switch',
      explanation:
        'Luring you in with one offer, then selling you something else. Make sure the deal you clicked is still the deal at checkout.',
    },
    'hard-to-cancel': {
      name: 'Hard to cancel',
      explanation:
        'Signing up takes a second; canceling is buried deep in menus or behind a phone line. Check how to cancel before you sign up.',
    },
    obstruction: {
      name: 'Obstruction',
      explanation:
        'Piling on extra steps and re-logins until you give up. If it feels tedious, it is working as designed.',
    },
    'comparison-prevention': {
      name: 'Comparison prevention',
      explanation:
        'Presenting plans in mismatched units so they are hard to compare. Convert everything to the same unit, like monthly or total cost.',
    },
    'forced-action': {
      name: 'Forced action',
      explanation:
        'Requiring an unrelated action, like signing up or syncing contacts, before you can continue. Ask whether the step is really necessary.',
    },
    'privacy-zuckering': {
      name: 'Privacy oversharing',
      explanation:
        'Nudging you to hand over more personal data than needed, as if keeping it would cost you. Always ask whether that field is truly required.',
    },
    'cookie-consent-trap': {
      name: 'Cookie consent trap',
      explanation:
        'Making "Accept all" big and easy while burying "Reject" several steps deep. The reject option is rarely where your eyes land first.',
    },
    nagging: {
      name: 'Nagging',
      explanation:
        'Asking again and again for permissions or sign-ups until you cave. "Maybe later" means "we will ask again."',
    },
    'fake-urgency': {
      name: 'Fake urgency',
      explanation:
        'Fake deadlines and countdowns that rush you and steal your time to think. If reloading resets the timer, the deadline is a lie.',
    },
    'fake-scarcity': {
      name: 'Fake scarcity',
      explanation:
        'Claiming "only a few left" to make you buy now. If the stock count never changes, you can safely doubt it.',
    },
    'fake-social-proof': {
      name: 'Fake social proof',
      explanation:
        'Fake popularity like "32 people are viewing this" so you follow the crowd. The number never comes with a source.',
    },
  },
}
