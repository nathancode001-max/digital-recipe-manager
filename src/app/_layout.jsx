import AlertBox from "@/components/AlertBox";
import { AlertProvider, useAlert } from "@/context/AlertContext";
import { Stack } from "expo-router";
import AuthProvider from "../context/AuthContext";
import { RecipeProvider } from "../context/RecipeContext";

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
      <RecipeProvider>
        <AlertProvider>
          <AppContent />
        </AlertProvider>
      </RecipeProvider>
    </AuthProvider>
  );
}