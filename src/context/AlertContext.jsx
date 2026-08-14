import { createContext, useContext, useState } from "react";

const AlertContext = createContext(null);

export function AlertProvider({ children }) {
  const [alert, setAlert] = useState({
    message: "",
    type: "success",
    id: 0,
  });

  const showAlert = (message, type = "success") => {
    setAlert({
      message,
      type,
      id: Date.now(),
    });
  };

  const hideAlert = () => {
    setAlert({
      message: "",
      type: "success",
      id: Date.now(),
    });
  };

  return (
    <AlertContext.Provider value={{ alert, showAlert, hideAlert }}>
      {children}
    </AlertContext.Provider>
  );
}

export function useAlert() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used inside AlertProvider");
  }
  return context;
}
