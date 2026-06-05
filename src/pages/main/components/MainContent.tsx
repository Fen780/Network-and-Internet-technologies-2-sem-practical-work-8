import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import bossMolokososImg from "../../../resources/images/boss-molokosos.jpg";
import heIsAllThatImg from "../../../resources/images/he-is-all-that.jpg";
import fordVsFerrariImg from "../../../resources/images/fordvsferrari.jpg";
import spyXFamilyImg from "../../../resources/images/spyxfamily.webp";
import kpopDemonHuntersImg from "../../../resources/images/kpopdemonhunters.webp";
import jobsImperiaImg from "../../../resources/images/jobs-imperia.jpg";
import kingsmanImg from "../../../resources/images/kingsman.jpg";
import SideCard from "./SideCard";
import CenterBottomCard from "./CenterBottomCard";
import { Link } from "react-router-dom";

export default function MainContent() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 2fr 1fr" },
        gap: "10px",
      }}
    >
      {/*левая колонка*/}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          borderRight: { xs: "none", md: "1px solid black" },
          pr: { xs: 0, md: "3px" },
          maxHeight: { xs: "none", md: "700px" },
          overflow: "hidden",
        }}
      >
        <SideCard
          title="Босс-молокосос 2"
          text="Жизнь семилетнего Тим Темплтона идеальна. Он обладает ярким воображением и получает всю любовь ...."
          imgSrc={bossMolokososImg}
          height="40%"
          index={5}
        />
        <SideCard
          title="Это всё он"
          text="Популярная старшеклассница и влиятельный блогер Пэджетт Сойер переживает унизительное расставание..."
          imgSrc={heIsAllThatImg}
          height="60%"
          index={6}
        />
      </Box>

      {/*центр*/}
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        {/*верхний блок*/}
        <Box
          sx={{
            border: "1px solid black",
            p: "10px",
            mb: "10px",
            height: "175px",
            overflow: "hidden",
          }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: "bold", textAlign: "center", m: 0 }}
          >
            Мулан
          </Typography>
          <Typography
            variant="body2"
            sx={{
              textAlign: "justify",
              maxHeight: "70%",
              overflow: "hidden",
              mt: 1,
            }}
          >
            Легендарная история о мужестве, чести и безграничной любви к
            семье.Когда на Китай нападают жестокие северные захватчики,
            император издает указ: каждая семья обязана отправить одного мужчину
            на службу в Имперскую армию. В семье молодой и своенравной Хуа Мулан
            нет других мужчин, кроме ее пожилого и больного отца, чей уход на
            фронт означает верную смерть.Не в силах примириться с жестокой
            судьбой, Мулан решается на отчаянный шаг. Она тайно забирает
            отцовские доспехи, крадет коня и под видом мужчины...
          </Typography>
          <Link to={`/movie/${7}`}>
            <Typography
              sx={{
                color: "rgb(175, 79, 10)",
                float: "right",
                textDecoration: "none",
              }}
            >
              Подробнее...
            </Typography>
          </Link>
        </Box>

        {/*нижний блок*/}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: "10px",
            flexGrow: 1,
          }}
        >
          <CenterBottomCard
            title="Форд против феррари"
            text="В начале 1960-х Генри Форд II принимает решение улучшить имидж компании и организовать гонку..."
            imgSrc={fordVsFerrariImg}
            borderColor="lightblue"
            index={8}
          />
          <CenterBottomCard
            title="Семья шпиона: Код «белый»"
            text="Секретный агент Лойд Форджер узнаёт, что его могут отстранить от выполнения текущей миссии..."
            imgSrc={spyXFamilyImg}
            borderColor="yellow"
            index={9}
          />
          <CenterBottomCard
            title="Кей-поп-охотницы на демонов"
            text="С древних времён девушки с необычными голосами охраняют людей от демонов. И вот, 3 героини..."
            imgSrc={kpopDemonHuntersImg}
            borderColor="pink"
            index={10}
          />
        </Box>
      </Box>

      {/*правая колонка*/}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          borderLeft: { xs: "none", md: "1px solid black" },
          pl: { xs: 0, md: "3px" },
          maxHeight: { xs: "none", md: "700px" },
          overflow: "hidden",
        }}
      >
        <SideCard
          title="Джобс: Империя соблазна"
          text="Фильм охватывает период жизни Стива Джобса с 1974 по 2001 год. История начинается с его студенческих лет..."
          imgSrc={jobsImperiaImg}
          height="60%"
          isReversed={true}
          index={11}
        />
        <SideCard
          title="Kingsman: Секретная служба"
          text="Эггси - молодой парень, который прошел службу в морской пехоте и имеет очень высокий уровень интеллекта..."
          imgSrc={kingsmanImg}
          height="40%"
          isReversed={true}
          index={12}
        />
      </Box>
    </Box>
  );
}
