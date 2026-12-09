/**
 * Lessons featured on the homepage, as IDs in the form "level/module/slug".
 * Copy IDs from docs\lesson-ids.txt. Up to 6 are shown.
 *
 * - An ID that does not exist fails the build (it is a typo).
 * - An ID that exists but is not published is skipped silently.
 * - If fewer than 6 are published, one lesson from each level not yet shown
 *   is added to fill the row.
 */
export const featuredLessonIds: string[] = [
  "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
  "beginner/stop-loss-orders/how-stop-loss-orders-work",
  "beginner/introduction-to-risk/what-is-investment-risk",
];