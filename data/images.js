// Picks a photo for each journal post by its topic.
const byTag = {
  Hillnest: "/images/photos/hillnest/2.jpg",
  Nashik: "/images/photos/naturesyde/1.jpg",
  Mumbai: "/images/photos/hillsyde/2.jpg",
  Company: "/images/photos/greensyde/3.jpg",
  Guide: "/images/photos/greensyde/2.jpg",
  Living: "/images/photos/countrysyde/1.jpg",
  Igatpuri: "/images/photos/naturesyde/3.jpg",
  Investment: "/images/photos/riversyde/1.jpg",
  Projects: "/images/photos/hillsyde/1.jpg",
};
export const postImage = (p) => p.image || byTag[p.tag] || "/images/photos/valleysyde/1.jpg";
