const px = (id: number, w = 1400): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const images = {
  portrait: {
    hero: '/images/Yung_C.E.O.jpeg',
    alt: '/images/Yung_C.E.O.jpeg',
  },
  pulse: {
    dashboard1: px(12969403, 1600),
    dashboard2: px(139387, 1200),
  },
  marcella: {
    hero: px(37322913, 1800),
    plated1: px(30507463, 1200),
    plated2: px(8093862, 1200),
    kitchen: px(35744593, 1400),
    table: px(5083907, 1200),
    waiter: px(30729159, 1200),
    tokyo1: px(33033776, 1200),
    tokyo2: px(35420091, 1200),
    woman: px(29989821, 1200),
    ambiance: px(26150612, 1200),
    appetizer: px(30754468, 1200),
  },
  studio: {
    team1: px(8117471, 1400),
    team2: px(6913322, 1400),
  },
  form: {
    hero: px(28993989, 1800),
    concrete: px(34658645, 1400),
    living1: px(36451512, 1400),
    living2: px(35189744, 1400),
  },
  iron: {
    hero: px(36387529, 1800),
    barbell: px(14913257, 1200),
    kettle1: px(38576472, 1200),
    kettle2: px(3838970, 1200),
    womanKb: px(14623712, 1200),
    pushup: px(3888342, 1200),
    dumbbell: px(3838339, 1200),
    row: px(20060599, 1200),
    floor: px(28636779, 1200),
    athlete: px(3837439, 1200),
    stretch: px(13965874, 1200),
  },
} as const;

export type SiteImages = typeof images;
