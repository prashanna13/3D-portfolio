const BHAKTAPUR_COUNT = 11;
export const BHAKTAPUR_IMAGES = Array.from({ length: BHAKTAPUR_COUNT }, (_, i) => ({
  full: `/bhaktapur/${i + 1}.jpg`,
  thumb: `/bhaktapur/${i + 1}.jpg`,
}));

const ANALOG_COUNT = 6;
export const ANALOG_IMAGES = Array.from({ length: ANALOG_COUNT }, (_, i) => ({
  full: `/analog/${i + 1}.JPG`,
  thumb: `/analog/${i + 1}.JPG`,
}));

export const WEDDING_IMAGES = [
  { full: `/wedding/sailesh weds rusha (1).jpg`, thumb: `/wedding/sailesh weds rusha (1).jpg` },
  { full: `/wedding/sailesh weds rusha (2).jpg`, thumb: `/wedding/sailesh weds rusha (2).jpg` },
  { full: `/wedding/sailesh weds rusha (3).jpg`, thumb: `/wedding/sailesh weds rusha (3).jpg` },
  { full: `/wedding/sailesh weds rusha (4).jpg`, thumb: `/wedding/sailesh weds rusha (4).jpg` },
  { full: `/wedding/sailesh weds rusha (5).jpg`, thumb: `/wedding/sailesh weds rusha (5).jpg` },
  { full: `/wedding/sailesh weds rusha (6).jpg`, thumb: `/wedding/sailesh weds rusha (6).jpg` },
  { full: `/wedding/sailesh weds rusha (7).jpg`, thumb: `/wedding/sailesh weds rusha (7).jpg` },
  { full: `/wedding/sailesh weds rusha (8).jpg`, thumb: `/wedding/sailesh weds rusha (8).jpg` },
  { full: `/wedding/sailesh weds rusha (9).jpg`, thumb: `/wedding/sailesh weds rusha (9).jpg` },
  { full: `/wedding/sailesh weds rusha (10).jpg`, thumb: `/wedding/sailesh weds rusha (10).jpg` },
  { full: `/wedding/sailesh weds rusha (11).jpg`, thumb: `/wedding/sailesh weds rusha (11).jpg` },
  { full: `/wedding/sanish weds shahista (1).jpg`, thumb: `/wedding/sanish weds shahista (1).jpg` },
  { full: `/wedding/sanish weds shahista (2).jpg`, thumb: `/wedding/sanish weds shahista (2).jpg` },
  { full: `/wedding/sanish weds shahista (3).jpg`, thumb: `/wedding/sanish weds shahista (3).jpg` },
  { full: `/wedding/sanish weds shahista (4).jpg`, thumb: `/wedding/sanish weds shahista (4).jpg` },
  { full: `/wedding/sanish weds shahista (5).jpg`, thumb: `/wedding/sanish weds shahista (5).jpg` },
  { full: `/wedding/sanish weds shahista (6).jpg`, thumb: `/wedding/sanish weds shahista (6).jpg` },
  { full: `/wedding/sanish weds shahista (7).jpg`, thumb: `/wedding/sanish weds shahista (7).jpg` },
  { full: `/wedding/sanish weds shahista (8).jpg`, thumb: `/wedding/sanish weds shahista (8).jpg` },
];

export const PHOTOGRAPHY = [
  {
    slug: "bhaktapur",
    title: "Bhaktapur",
    category: "Street",
    layout: "wide",
    aperture: "—",
    shutter: "—",
    iso: "—",
    images: BHAKTAPUR_IMAGES,
  },
  {
    slug: "analog",
    title: "Analog Photography",
    category: "Analog",
    layout: "narrow",
    aperture: "f/4",
    shutter: "1/125",
    iso: "ISO 400",
    images: ANALOG_IMAGES,
  },
  { slug: "brand", title: "Brand", category: "Brand", layout: "narrow", aperture: "—", shutter: "—", iso: "—" },
  {
    slug: "wedding",
    title: "Wedding",
    category: "Wedding",
    layout: "tall",
    aperture: "—",
    shutter: "—",
    iso: "—",
    images: WEDDING_IMAGES,
  },
  { slug: "portrait", title: "Portrait Photography", category: "Portrait", layout: "tall", aperture: "f/2.0", shutter: "1/200", iso: "ISO 200" },
  { slug: "travel", title: "Travel Photography", category: "Travel", layout: "full", aperture: "f/8", shutter: "1/320", iso: "ISO 100" },
];
