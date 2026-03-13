import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useEffect } from "react";
import "../global.css";
import { ErrorBoundary } from "../src/components/common/ErrorBoundary";
import { analyticsService } from "../src/services/analytics.service";

const queryClient = new QueryClient();

export default function RootLayout() {
  useEffect(() => {
    analyticsService.init();
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
