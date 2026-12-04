/* eslint @typescript-eslint/no-require-imports: ["error", { "allow": ["^\\.\\./assets/images/(?:[\\w-]+/)*[\\w-]+\\.(?:jpg|png)$"] }] -- Metro bundles these static image references. */

/** Bundled Crestview photography (same campus + ministry photos as the website). */
export const photos = {
  campus: require('../assets/images/hero-sanctuary.jpg'),
  mark: require('../assets/images/brand/mark-badge.png'),
  worship: require('../assets/images/worship-team.jpg'),
  kids: require('../assets/images/kids-event.jpg'),
  youth: require('../assets/images/youth-group.jpg'),
  prayer: require('../assets/images/prayer-circle.jpg'),
  mission: require('../assets/images/mission-values.jpg'),
  fellowship: require('../assets/images/sanctuary-fellowship.jpg'),
} as const;
