import { useTranslations } from "next-intl";
import { Webhook } from "lucide-react";
import EmptyState from "../shared/empty-state";

export const NoEventsPlaceholder = () => {
const t = useTranslations("webhook-events-placeholder");

  return (
    <div className="rounded-xl border border-neutral-200 py-10">
      <EmptyState
        icon={Webhook}
        title={t('empty-state.title')}
        description={t('empty-state.description')}
      />
    </div>
  );
};
