import React from "react";
import DarkPortfolio from "./DarkPortfolio";

const App = () => {
  const [isDarkMode] = React.useState(true);
  const toggleDarkMode = () => {
  };

  return (
    <>
        <DarkPortfolio isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
    </>
  );
};

export default App;
