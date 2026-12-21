// Facts the site states, in one place for structured data (JSON-LD) and /llms.txt, so search engines and AI
// answer engines read the same words visitors do (2026-12-11).
// SERVICES repeats each row's summary on /services word for word; check:seo fails if one stops matching.
// FAQ and POLICIES are rendered on /info from these lists, so they can't drift. On the site Tati speaks as "I"
// (owner, 2026-12-13); structured data and /llms.txt have no speaker, so they name her. The few answers that
// differ only by that are in FIRST_PERSON, and /info renders FAQ_ON_PAGE and POLICIES_ON_PAGE.

export const GROUPS = [
  { id: 'lashes', name: 'Lash extensions', about: 'Synthetic lashes attached to your natural lashes so they look longer and fuller, shaped to your eyes and the health of your natural lashes.' },
  { id: 'brows', name: 'Brows', about: 'Pigment placed in the skin for soft, long-lasting results. It lasts from several months to years, depending on the area, your skin and aftercare. Every permanent makeup service starts with a free consultation.' },
  { id: 'lips', name: 'Lips', about: 'Permanent makeup for the lips, from a soft tint to correcting uneven tone. Starts with a free consultation.' },
] as const;

export const SERVICES = [
  { id: 'classic', group: 'lashes', name: 'Classic lashes', about: 'One extension on each natural lash. The most natural option, in place of mascara.' },
  { id: 'hybrid', group: 'lashes', name: 'Hybrid lashes', about: 'Classic lashes mixed with light volume fans for texture and fullness without full drama.' },
  { id: 'volume', group: 'lashes', name: 'Volume lashes', about: 'Several fine extensions fanned on each lash. The fullest, fluffiest set.' },
  { id: 'microblading', group: 'brows', name: 'Microblading', about: 'Fine, hair-like strokes made by hand for the most natural brow. Best for even brow hair and normal to dry skin.' },
  { id: 'powder', group: 'brows', name: 'Powder brows', about: 'Soft shading made with a machine, like brows filled in with makeup. Suits every skin type.' },
  { id: 'combo', group: 'brows', name: 'Combo brows', about: 'Hair strokes at the front, shading through the tail. More strokes keep it natural; more shading adds boldness.' },
  { id: 'corrections', group: 'brows', name: 'Corrections', about: 'Color correction for older permanent makeup. Starts with a free in-person consultation and often takes more than one session.' },
  { id: 'tint', group: 'brows', name: 'Brow tint and lamination', about: 'Not permanent makeup. Tint darkens and defines, lasting up to 2 weeks on skin and 4 on hair. Lamination relaxes brow hairs so they sit lifted, for fuller-looking brows.' },
  { id: 'lip-blush', group: 'lips', name: 'Lip blush', about: 'Color and definition for your lips, from a soft tint to a saturated, lipstick-inspired look.' },
  { id: 'lip-neutralization', group: 'lips', name: 'Lip neutralization', about: 'Gradually neutralizes dark or uneven pigment on the lips over a few sessions.' },
] as const;

export const FAQ = [
  { q: 'How long does permanent makeup last?', a: 'Usually 1 to 3 years. Pigment fades naturally over time, so a yearly touch-up keeps it looking its best. How long it lasts depends on your skin type and lifestyle.' },
  { q: 'How often will I need a touch-up?', a: 'It depends on skin type, pigment, sun exposure, smoking, skin care, iron levels and peels. At each touch-up, Tati checks how your skin held the pigment and adjusts.' },
  { q: 'Does it hurt?', a: 'Most clients say it feels no worse than tweezing or threading. A numbing cream is used before and during. Following the pre-care steps closely makes a real difference.' },
  { q: 'How long does the appointment take?', a: 'First sessions take 2 to 3 hours. Touch-ups take about 1 to 2 hours.' },
  { q: 'What will my brows look like right after?', a: 'Darker, bolder and warmer than the healed result, sometimes a little red or swollen for up to 48 hours. Light flaking starts around day 3, so don’t pick. Brows are fully healed in 4 to 6 weeks.' },
  { q: 'How many sessions will I need?', a: 'At least two: the first session and a perfecting touch-up 6 weeks later, where color and density are adjusted.' },
  { q: 'How will my lips look right after lip blush?', a: 'Slightly fuller and darker, like lipstick. Swelling settles and color fades up to 50% within about 4 days, then softens into a natural flush.' },
] as const;

export const POLICIES = [
  { name: 'Grace period', text: '15 minutes. After that the appointment is cancelled and 50% of the service is charged.' },
  { name: 'Cancelling', text: 'Cancel or reschedule at least 24 hours ahead. Later cancellations are charged 50% of the service.' },
  { name: 'No-shows', text: 'Charged 100%.' },
  { name: 'Permanent makeup', text: 'Needs a free consultation first. Previous permanent makeup needs clear photos for approval.' },
  { name: 'Lash fills', text: 'Must be within 4 weeks. After 4 weeks it’s a full set.' },
  { name: 'No refunds', text: 'Tati invests her time in every appointment and will always work with you on a resolution if you’re not satisfied.' },
] as const;

// The same answers as Tati says them on /info (keyed by question or policy name); everything else is identical
const FIRST_PERSON: Record<string, string> = {
  'How often will I need a touch-up?': 'It depends on skin type, pigment, sun exposure, smoking, skin care, iron levels and peels. At each touch-up, I check how your skin held the pigment and adjust.',
  'No refunds': 'I invest my time in every appointment and will always work with you on a resolution if you’re not satisfied.',
};
export const FAQ_ON_PAGE = FAQ.map(({ q, a }) => ({ q, a: FIRST_PERSON[q] ?? a }));
export const POLICIES_ON_PAGE = POLICIES.map(({ name, text }) => ({ name, text: FIRST_PERSON[name] ?? text }));
