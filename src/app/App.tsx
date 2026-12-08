import { useState, type ComponentType } from "react";
import { AppShell } from "../components/layout/AppShell";
import { AiProvidersPage } from "../features/ai-providers/AiProvidersPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { DevicePage } from "../features/device-intelligence/DevicePage";
import { ToolsPage } from "../features/marketplace/ToolsPage";
import { ResourcesPage } from "../features/resources/ResourcesPage";
import { SettingsPage } from "../features/settings/SettingsPage";
import { I18nProvider } from "../i18n";
import { ErrorBoundary } from "./ErrorBoundary";
import { defaultRoute, type RouteId } from "./routes";
import { Sidebar } from "./Sidebar";

const pages: Record<RouteId, ComponentType> = {
  dashboard: DashboardPage,
  tools: ToolsPage,
  resources: ResourcesPage,
  aiProviders: AiProvidersPage,
  device: DevicePage,
  settings: SettingsPage,
};

export function App() {
  const [route, setRoute] = useState<RouteId>(defaultRoute);
  const CurrentPage = pages[route];

  return (
    <I18nProvider>
      <AppShell sidebar={<Sidebar current={route} onNavigate={setRoute} />}>
        <ErrorBoundary key={route}>
          <CurrentPage />
        </ErrorBoundary>
      </AppShell>
    </I18nProvider>
  );
}
