import { PlayerKey } from '../../types/players';

export interface QuestionScore {
  provisional: number;
  confirmed: number | null;
}

export type QuestionPlayerScores = Record<PlayerKey, QuestionScore>;

/** Shorthand: s(provisional, confirmed) — confirmed defaults to null (not yet confirmed) */
function s(provisional = 0, confirmed: number | null = null): QuestionScore {
  return { provisional, confirmed };
}

/** Shorthand: confirmed-only score, e.g. c(25) = s(0, 25) */
function c(confirmed: number): QuestionScore {
  return { provisional: 0, confirmed };
}

/** Provisional cell text; blank once the score is confirmed with nothing left provisional */
export function fmtProvisional(score: QuestionScore): string {
  if (score.confirmed !== null && score.provisional === 0) return '';
  return score.provisional >= 0 ? `+${score.provisional}` : `${score.provisional}`;
}

/** All-zero scores for all players */
function z(): QuestionPlayerScores {
  return {
    kundan: s(),
    anna: s(),
    jazz: s(),
    omar: s(),
    joe: s(),
    michael: s(),
    koli: s(),
  };
}

/**
 * Single source of truth for all question scores.
 *
 * HOW TO UPDATE:
 *   - Edit the provisional/confirmed values for the relevant question and player.
 *   - The total-scores page and each question page both read from here automatically.
 *
 * NOTES ON SPECIFIC QUESTIONS:
 *   - Q10: per-race points (race1pts…race5pts) also live inside question-10.component.ts
 *          for the per-race breakdown display. Update both when a race result lands.
 *   - Q14: per-team winner (results.mercedesWinner etc.) also lives inside question-14.component.ts
 *          for the +5 badge display. Update both when a result is confirmed.
 *   - Q15/Q16: per-driver podium points (points1…points3) also live in their components.
 *              Update both when a race result lands.
 *   - Q17: per-statement answers live in question-17.component.ts for the True/False display.
 *          Only scores.ts needs updating for the total-scores page.
 *   - Q18: interRaces/wetRaces arrays live in question-18.component.ts for the per-race display.
 *          Update both when a race result lands.
 */
export const questionScores: Record<number, QuestionPlayerScores> = {
  // ── Q1: World Champion ─────────────────────────────────────────────────────
  1: {
    kundan:  s(1),
    anna:    s(1),
    jazz:    s(5),
    omar:    s(0),
    joe:     s(0),
    michael: s(5),
    koli:    s(5),
  },

  // ── Q2: Constructors 6th ───────────────────────────────────────────────────
  2: {
    kundan:  s(5),
    anna:    s(0),
    jazz:    s(0),
    omar:    s(1),
    joe:     s(5),
    michael: s(10),
    koli:    s(0),
  },

  // ── Q3: Drivers 4th ────────────────────────────────────────────────────────
  3: {
    kundan:  s(1),
    anna:    s(0),
    jazz:    s(5),
    omar:    s(10),
    joe:     s(5),
    michael: s(1),
    koli:    s(5),
  },

  // ── Q4: Most DOTD awards ───────────────────────────────────────────────────
  4: {
    kundan:  s(6),
    anna:    s(6),
    jazz:    s(3),
    omar:    s(9),
    joe:     s(9),
    michael: s(3),
    koli:    s(3),
  },

  // ── Q5: Most laps raced ──────────────────────────────────────────────────────
  5: {
    kundan:  s(4),
    anna:    s(0),
    jazz:    s(18),
    omar:    s(4),
    joe:     s(4),
    michael: s(4),
    koli:    s(18),
  },

  // ── Q6: Every Podium driver ────────────────────────────────────────────────
  6: {
    kundan:  s(-3, 40),
    anna:    s(-12, 40),
    jazz:    s(-12, 40),
    omar:    s(-9, 40),
    joe:     s(-9, 32),
    michael: s(-3, 32),
    koli:    s(-18, 40),
  },

  // ── Q7: Every Q1 elimination ───────────────────────────────────────────────
  7: {
    kundan:  s(-3, 56),
    anna:    s(-3, 32),
    jazz:    s(-3, 40),
    omar:    s(-6, 72),
    joe:     s(-6, 56),
    michael: s(0, 0),
    koli:    s(-3, 8),
  },

  // ── Q8: Most chaotic race weekends ─────────────────────────────────────────
  8: {
    kundan:  c(15),
    anna:    c(35),
    jazz:    c(35),
    omar:    c(5),
    joe:     c(35),
    michael: c(55),
    koli:    c(55),
  },

  // ── Q9: Team with least DNFs ───────────────────────────────────────────────
  9: {
    kundan:  c(-20),
    anna:    c(-20),
    jazz:    c(-40),
    omar:    c(-20),
    joe:     c(-40),
    michael: c(-30),
    koli:    c(-20),
  },

  // ── Q10: Driver race point picks (sub-scores in component) ─────────────────
  10: {
    kundan:  c(2),
    anna:    c(0),
    jazz:    c(10),
    omar:    c(2),
    joe:     c(10),
    michael: c(17),
    koli:    c(16),
  },

  // ── Q11: Sprint World Champion ─────────────────────────────────────────────
  11: {
    kundan:  c(12),
    anna:    c(12),
    jazz:    c(15),
    omar:    c(25),
    joe:     c(6),
    michael: c(8),
    koli:    c(10),
  },

  // ── Q12: Sprint/main race same winner count ────────────────────────────────
  12: {
    kundan:  c(1),
    anna:    c(1),
    jazz:    c(0),
    omar:    c(5),
    joe:     c(0),
    michael: c(1),
    koli:    c(5),
  },

  // ── Q13: Most pit-stop sprint race ─────────────────────────────────────────
  13: {
    kundan:  c(10),
    anna:    c(10),
    jazz:    c(10),
    omar:    c(30),
    joe:     c(10),
    michael: c(30),
    koli:    c(30),
  },

  // ── Q14: Team mate battles (sub-scores / +5 badges in component) ───────────
  14: {
    kundan:  s(25),
    anna:    s(25),
    jazz:    s(25),
    omar:    s(35),
    joe:     s(25),
    michael: s(35),
    koli:    s(30),
  },

  // ── Q15: Australian GP podium (per-driver pts in component) ────────────────
  15: {
    kundan:  c(4),
    anna:    c(5),
    jazz:    c(2),
    omar:    c(7),
    joe:     c(2),
    michael: c(0),
    koli:    c(0),
  },

  // ── Q16: Abu Dhabi GP podium (per-driver pts in component) ─────────────────
  16: z(),

  // ── Q17: True or False ─────────────────────────────────────────────────────
  17: {
    kundan:  s(10, 5),
    anna:    s(10, 10),
    jazz:    s(10, 10),
    omar:    s(10,5),
    joe:     s(10, 10),
    michael: s(5,5),
    koli:    s(5, 10),
  },

  // ── Q18: Wet races (interRaces/wetRaces arrays in component) ───────────────
  18: {
    kundan:  c(10),
    anna:    s(),
    jazz:    s(),
    omar:    c(5),
    joe:     s(),
    michael: s(),
    koli:    s(),
  },

  // ── Q19: F1.5 Champion ─────────────────────────────────────────────────────
  19: {
    kundan:  s(0),
    anna:    s(0),
    jazz:    s(4),
    omar:    s(6),
    joe:     s(0),
    michael: s(0),
    koli:    s(8),
  },

  // ── Q20: Grand Slam gamble ─────────────────────────────────────────────────
  20: {
    kundan:  c(30),
    anna:    s(),
    jazz:    s(),
    omar:    c(30),
    joe:     c(30),
    michael: c(30),
    koli:    s(),
  },
};
