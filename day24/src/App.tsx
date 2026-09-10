import "./App.css";
import LeaveDataContextProvider from "./context/LeaveDataContext";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <>
      <LeaveDataContextProvider>
        <HomePage />
      </LeaveDataContextProvider>
    </>
  );
}

export default App;
