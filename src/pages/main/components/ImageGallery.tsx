import { Box } from "@mui/material";

import violetImg from "../../../resources/images/violet.webp";
import frozenImg from "../../../resources/images/frozen.jpg";
import spidermanImg from "../../../resources/images/spiderman.jpg";
import batmanImg from "../../../resources/images/batman.jpg";
import noParkingImg from "../../../resources/images/no-parking.jpg";
import { Link } from "react-router-dom";

const galleryImages = [
  {
    href: "#",
    src: violetImg,
    alt: "Вайолет Эвергарден Фильм",
  },
  { href: "/", src: frozenImg, alt: "Холодное сердце 2" },
  { href: "/", src: spidermanImg, alt: "Человек паук - нет пути домой" },
  { href: "/", src: batmanImg, alt: "Бэтмэн" },
  { href: "/", src: noParkingImg, alt: "Не парковаться" },
];

export default function ImageGallery() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", sm: "flex-end" },
        justifyContent: "space-between",
        flexWrap: { xs: "wrap", sm: "nowrap" },
        mt: 1,
        mb: 2,
      }}
    >
      {galleryImages.map((image, index) => {
        const isTopAligned = index === 1 || index === 3;

        return (
          <Box
            key={index}
            component="a"
            href={image.href}
            sx={{
              width: { xs: "100%", sm: "19%" },
              margin: { xs: "5px 0", sm: "0 1px" },
              textDecoration: "none",
              alignSelf: {
                xs: "auto",
                sm: isTopAligned ? "flex-start" : "auto",
              },
            }}
          >
            <Link to={`/movie/${index}`}>
              <Box
                component="img"
                src={image.src}
                alt={image.alt}
                sx={{
                  width: "100%",
                  display: "block",
                }}
              />
            </Link>
          </Box>
        );
      })}
    </Box>
  );
}
