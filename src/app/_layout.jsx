import AlertBox from "@/components/AlertBox";
import { AlertProvider, useAlert } from "@/context/AlertContext";
import { Stack } from "expo-router";
import AuthProvider from "../context/AuthContext";

function AppContent() {
  const { alert } = useAlert();

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <AlertBox
        message={alert.message}
        type={alert.type}
        alertId={alert.id}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AlertProvider>
        <AppContent />
      </AlertProvider>
    </AuthProvider>
  );
}