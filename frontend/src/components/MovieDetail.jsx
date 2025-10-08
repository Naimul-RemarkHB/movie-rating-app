import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import * as React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// services
import { getMovieDetail } from "../services/apiServices";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export default function ColumnLayoutInsideGrid() {
  const { id } = useParams();
  const [movie, setMovie] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getMovieDetail(id);
        if (response.status === 200) {
          setMovie(response.data);
        }
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    }
    fetchData();
  }, [id]);

  return (
    <Box sx={{ flexGrow: 1, padding: "2rem" }}>
      <Grid container spacing={2}>
        <Grid item size={4}>
          <Stack spacing={2}>
            <Item>
              <img
                src={movie.dp}
                className="img-fluid rounded"
                alt={movie.title || "Movie poster"}
              />
            </Item>
            {movie.statsRes?.map((item) => (
              <Item key={item.id}>
                {item.title}: {item.value}
              </Item>
            ))}
          </Stack>
        </Grid>
        <Grid item size={8}>
          <Stack spacing={2}>
            <Item>
              <p>
                {movie.description} <br />
                <i
                  className="fa fa-star"
                  style={{ color: "rgb(234, 234, 13)" }}
                />{" "}
                {movie.avg_rating} ({movie.ratings?.length})
              </p>
            </Item>
            <Item>
              <Typography
                variant="subtitle1"
                textAlign={"start"}
                mb={1}
                color="rgb(46, 88, 188)"
                fontWeight={"bold"}
              >
                CASTINGS
              </Typography>
              {movie.castings?.map((item) => (
                <Stack
                  key={item.id}
                  direction="row"
                  spacing={2}
                  alignItems="flex-start"
                >
                  <Stack>
                    <img
                      src={item.dp}
                      alt={"not found"}
                      style={{ width: "45px", height: "45px" }}
                      className="rounded-circle"
                    />
                    <Stack>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {item.cast_name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.role}
                      </Typography>
                    </Stack>
                  </Stack>
                </Stack>
              ))}
            </Item>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
