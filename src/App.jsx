import "./App.css";
import MainContent from "./components/MainContent";
import Container from "@mui/material/Container";

import { createTheme, ThemeProvider } from "@mui/material/styles";
const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
 
});
function App() {

  return (
    <>
      <ThemeProvider theme={theme}>
        <div
          style={{ width: "100vw", display: "flex", justifyContent: "center" }}
        >
          <Container maxWidth="xl">
            <MainContent />
          </Container>
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
