import GalleryNav from "@/app/components/client/navbar/GalleryNav";

export const metadata = {
  title: {
    template: `%s-Gallery`,
    default: "Gallery",
  },
};

const GalleryLayout = ({ children }) => {
  return <GalleryNav>{children}</GalleryNav>;
};

export default GalleryLayout;
