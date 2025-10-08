import Typography from "@mui/material/Typography";
import {
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBCardText,
  MDBCardTitle,
} from "mdb-react-ui-kit";
import * as React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
        console.error("Error fetching movies:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <div>
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight="bold"
        marginTop="2rem"
      >
        <span style={{ color: "rgb(46, 88, 188)" }}>ALL</span>{" "}
        <span style={{ color: "rgb(234, 234, 13)" }}>MOVIES</span>
      </Typography>

      <div
        style={{
          display: "flex",
          overflowX: "auto",
          scrollBehavior: "smooth",
          padding: "20px",
          gap: "16px",
        }}
        className="custom-scroll"
      >
        {itemList.length > 0 ? (
          itemList.map((movie) => (
            <Link
              to={"/detail/" + movie.id}
              key={movie.id}
              style={{ textDecoration: "none" }}
            >
              <MDBCard
                style={{
                  width: 250,
                  height: 400,
                  flexShrink: 0,
                  cursor: "pointer",
                  transition: "box-shadow 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 8px 20px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.2)";
                }}
              >
                <MDBCardImage
                  src={movie.dp}
                  alt={movie.title}
                  position="top"
                  style={{
                    width: "100%",
                    height: 300,
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />
                <MDBCardBody>
                  <MDBCardTitle>{movie.title}</MDBCardTitle>
                  <MDBCardText>
                    <i
                      className="fa fa-star"
                      style={{ color: "rgb(234, 234, 13)" }}
                    />{" "}
                    {movie.avg_rating}
                  </MDBCardText>
                </MDBCardBody>
              </MDBCard>
            </Link>
          ))
        ) : (
          <p>Loading movies...</p>
        )}
      </div>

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
  );
}
