function unsplash(id: string, params = "auto=format&fit=crop&q=80") {
  return `https://images.unsplash.com/photo-${id}?${params}`;
}

// Free-to-use Unsplash photos. Photographer credited per Unsplash's license
// (attribution not required, credited here for provenance/records).
export const IMAGES = {
  atlantaDusk: {
    src: unsplash("1575917649705-5b59aaa12e6b", "auto=format&fit=crop&w=2400&q=80"),
    alt: "Midtown Atlanta skyline at dusk",
    credit: "@brxdlxy",
  },
  darkCurves: {
    src: unsplash("1726910133626-9b573eca70ff", "auto=format&fit=crop&w=2000&q=80"),
    alt: "",
    credit: "@philipsfuture",
  },
  heroHome: {
    src: unsplash("1517048676732-d65bc937f952", "auto=format&fit=crop&w=2069&q=80"),
    alt: "Professionals in a modern office consultation",
    credit: "Dylan Gillis",
  },
  atlantaSkyline: {
    src: unsplash("1663601460253-aba72eea6edf", "auto=format&fit=crop&w=2069&q=80"),
    alt: "Atlanta, Georgia skyline",
    credit: "Lance Asper",
  },
  individuals: {
    src: unsplash("1628348068343-c6a848d2b6dd", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Professional reviewing documents with a client",
    credit: "Towfiqu barbhuiya",
  },
  businesses: {
    src: unsplash("1520333789090-1afc82db536a", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Small business owner working at an organized desk",
    credit: "bruce mars",
  },
  about: {
    src: unsplash("1499750310107-5fef28a66643", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Professionals reviewing documents together in an office",
    credit: "Andrew Neel",
  },
  trustSigning: {
    src: unsplash("1758518731462-d091b0b4ed0d", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Professionals reviewing and signing a document",
    credit: "Vitaly Gariev",
  },
  officeInterior: {
    src: unsplash("1618381801643-3d253a63a386", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Clean, modern professional office interior",
    credit: "Markus Spiske",
  },
  consultation: {
    src: unsplash("1573167507387-6b4b98cb7c13", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Professional consultation in an office setting",
    credit: "Christina @ wocintechchat.com",
  },
  smallBusiness: {
    src: unsplash("1556740758-90de374c12ad", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Small business owner at work",
    credit: "Blake Wisz",
  },
  teamMeeting: {
    src: unsplash("1606836591695-4d58a73eba1e", "auto=format&fit=crop&w=1600&q=80"),
    alt: "Team meeting in a professional office",
    credit: "Rodeo Project Management Software",
  },
} as const;
