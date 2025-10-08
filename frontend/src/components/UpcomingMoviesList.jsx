import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import Typography from "@mui/material/Typography";
import * as React from "react";
import { useEffect, useState } from "react";

// services
import { getMovies } from "../services/apiServices";

export default function TitlebarImageList() {
  const [itemList, setItemList] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getMovies();

        if (response.status === 200) {
          setItemList(response.data);
        }
      } catch (error) {
        console.error("Error fetching account details:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      <Typography
        variant="h4"
        textAlign={"center"}
        fontWeight={"bold"}
        marginTop={"2rem"}
      >
        <span style={{ color: "rgb(46, 88, 188)" }}>UPCOMING</span>{" "}
        <span style={{ color: "rgb(234, 234, 13)" }}>MOVIES</span>
      </Typography>
      <p style={{ textAlign: "center" }}>We constantly offers new movies</p>

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          scrollBehavior: "smooth",
          padding: "10px",
          scrollbarWidth: "thin",
        }}
        className="custom-scroll"
      >
        <ImageList
          sx={{
            flexWrap: "nowrap",
            display: "flex",
            width: "max-content",
            height: "auto",
          }}
        >
          {itemList.map((item) => (
            <ImageListItem
              key={item.id}
              sx={{
                minWidth: 250,
                marginRight: 2,
                cursor: "pointer",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
                },
              }}
            >
              <img
                srcSet={`${item.dp}?w=248&fit=crop&auto=format&dpr=2 2x`}
                src={`${item.dp}?w=248&fit=crop&auto=format`}
                alt={item.title}
                loading="lazy"
                style={{ borderRadius: "10px" }}
              />
              <ImageListItemBar
                title={item.title}
                style={{ textAlign: "center" }}
              />
            </ImageListItem>
          ))}
        </ImageList>

        <style>{`
        .custom-scroll::-webkit-scrollbar {
          height: 8px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: #1a1a1a;
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background-color: #888;
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background-color: #555;
        }
      `}</style>
      </div>
    </div>
  );
}
