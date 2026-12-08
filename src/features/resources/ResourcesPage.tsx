import { Page } from "../../components/layout/Page";
import { EmptyState } from "../../components/ui/EmptyState";
import { useMessages } from "../../i18n";

export function ResourcesPage() {
  const m = useMessages().pages.resources;
  return (
    <Page title={m.title} description={m.description}>
      <EmptyState title={m.emptyTitle} body={m.emptyBody} />
    </Page>
  );
}
