import React, { useEffect, useReducer, useState } from "react";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Prayer from "./Prayer";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import axios from "axios";
import moment from "moment";
import "moment/dist/locale/ar-dz";
moment.locale("ar");

const availableCities = [
  {
    displayName: "القاهرة",
    apiName: "Cairo",
  },
  {
    displayName: "المنصورة",
    apiName: "Al-Mansoura",
  },
  {
    displayName: "طنطا",
    apiName: "Tanta",
  },
  {
    displayName: "الاسكندرية",
    apiName: "Alexandria",
  },
  {
    displayName: "الجيزة",
    apiName: "Gizeh",
  },
];
const prayersArray = [
  { key: "Fajr", displayName: "الفجر" },
  { key: "Dhuhr", displayName: "الظهر" },
  { key: "Asr", displayName: "العصر" },
  { key: "Maghrib", displayName: "المغرب" },
  { key: "Isha", displayName: "العشاء" },
];





export default function MainContent() {
  
  //State
  const [timings, setTimings] = useState({
    Fajr: "05:15",
    Dhuhr: "12:48",
    Asr: "16:16",
    Maghrib: "18:52",
    Isha: "20:10",
  });

  const [selectedCity, setSelectedCity] = useState({
    displayName: "القاهرة",
    apiName: "Cairo",
  });

  const [today, setToday] = useState("");

  const [nextPrayerIndex, setNextPrayerIndex] = useState(0);
  const [remainingTime, setRemainingTime] = useState("");

  //get data from api
  const getTimings = async () => {
    const response = await axios.get(
      `https://api.aladhan.com/v1/timingsByCity?country=EG&city=${selectedCity.apiName}`
    );
    // console.log(response.data.data.timings);
    setTimings(response.data.data.timings);
  };

 

  useEffect(() => {
   getTimings();
    console.log("hi");
  }, [selectedCity.displayName]);

  useEffect(() => {
    const t = moment().format("MMMM Do YYYY |  h:mm a");
    setToday(t);

    let interval = setInterval(() => {
      // console.log("hello");
      // setTimer((t) => t - 1);
      setupCountdownTimer();
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [timings]);

  // function to handle change city
  const handleCityChange = (e) => {
    const cityObject = availableCities.find((city) => {
      return city.apiName === e.target.value;
    });
    // console.log(e.target.value);
    setSelectedCity(cityObject);
  };

  const setupCountdownTimer = () => {
    const momemtNow = moment();
    let nextPrayer;

    // const isha = timings["Isha"];
    // console.log(isha);
    // const ishaMoment = moment(isha , "hh:mm");
    // console.log(momemtNow.isBefore(ishaMoment));
    if (
      momemtNow.isAfter(moment(timings["Fajr"], "hh:mm")) &&
      momemtNow.isBefore(moment(timings["Dhuhr"], "hh:mm"))
    ) {
      // nextPrayer = "Dhuhr";
      nextPrayer = 1;
    } else if (
      momemtNow.isAfter(moment(timings["Dhuhr"], "hh:mm")) &&
      momemtNow.isBefore(moment(timings["Asr"], "hh:mm"))
    ) {
      nextPrayer = 2;
    } else if (
      momemtNow.isAfter(moment(timings["Asr"], "hh:mm")) &&
      momemtNow.isBefore(moment(timings["Maghrib"], "hh:mm"))
    ) {
      nextPrayer = 3;
    } else if (
      momemtNow.isAfter(moment(timings["Maghrib"], "hh:mm")) &&
      momemtNow.isBefore(moment(timings["Isha"], "hh:mm"))
    ) {
      nextPrayer = 4;
    } else {
      nextPrayer = 0;
    }
    setNextPrayerIndex(nextPrayer);

    // now after kno=wimg the next prayer , we can setup countdown timer by getting prayers time

    const nextPrayerObject = prayersArray[nextPrayer];
    const nextPrayerTime = timings[nextPrayerObject.key];
    const nextPrayerTimeMoment = moment(nextPrayerTime, "hh:mm");

    // console.log(nextPrayerTime);// is string 12:48 pm

    let remainingTime = moment(nextPrayerTime, "hh:mm").diff(momemtNow);

    // console.log(remainingTime);// mm seconds

    if (remainingTime < 0) {
      const midnightDiff = moment("23:59:59", "hh:mm:ss").diff(momemtNow);
      const fajrToMidnightDiff = nextPrayerTimeMoment.diff(
        moment("00:00:00", "hh:mm:ss")
      );

      const totalDifferance = midnightDiff + fajrToMidnightDiff;

      remainingTime = totalDifferance;
    }

    const durationRemainingTime = moment.duration(remainingTime);
    setRemainingTime(
      `${durationRemainingTime.seconds()} : ${durationRemainingTime.minutes()} : ${durationRemainingTime.hours()}`
    );

    // console.log(durationRemainingTime.hours(), durationRemainingTime.minutes() , durationRemainingTime.seconds());
  };
  // console.log(prayersArray[0]);
  return (
    <>
      {/* Top Raw */}
      <Grid container>
        <Grid size={{ xs: 12, sm: 6 }}>
          <div>
            <h2>{today}</h2>
            <h1>{selectedCity.displayName}</h1>
          </div>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Stack
            sx={{ display: "flex" }}
            alignItems={{ sm: "center", md: "flex-start" }}
          >
            <h2>متبقي حتي صلاة {prayersArray[nextPrayerIndex].displayName}</h2>
            <h1>{remainingTime}</h1>
          </Stack>
        </Grid>
      </Grid>
      {/* End Top Raw */}
      <Divider sx={{ borderColor: "#fff", opacity: "0.1" }} />
      
      <Grid
        container
        sx={{ mt: 5 }}
        justifyContent={{ lg: "space-around" }}
        rowSpacing={2}
        columnSpacing={2}
      >
        <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} sx={{}}>
          <Prayer name="الفجر" time={timings.Fajr} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
          <Prayer name="الظهر" time={timings.Dhuhr} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
          <Prayer name="العصر" time={timings.Asr} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
          <Prayer name="المغرب" time={timings.Maghrib} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
          <Prayer name="العشاء" time={timings.Isha} />
        </Grid>
      </Grid>
        
      {/* End Prayers-Cards */}
      <Stack direction="row" sx={{ mt: 8, mb: 3 }} justifyContent={"center"}>
        <FormControl sx={{ width: "40%", borderColor: "white" }}>
          <InputLabel sx={{ color: "white" }} id="demo-simple-select-label">
            <span>المدينة</span>
          </InputLabel>
          <Select
            sx={{ color: "white", borderColor: "white", marginBottom: "250px" }}
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={selectedCity.apiName}
            label="Age"
            onChange={handleCityChange}
          >
            {availableCities.map((city) => {
              return (
                <MenuItem key={city.apiName} value={city.apiName}>
                  {city.displayName}
                </MenuItem>
              );
            })}
          </Select>
        </FormControl>
      </Stack>
    </>
  );
}
