import { useTranslations } from "next-intl";
import { currencyFormatter, DUB_WORDMARK, formatDate } from "@dub/utils";
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import { Footer } from "../components/footer";

export function PartnerPayoutSent({
  email = "panic@thedis.co",
  program = {
    id: "prog_CYCu7IMAapjkRpTnr8F1azjN",
    name: "Acme",
    logo: DUB_WORDMARK,
  },
  payout = {
    id: "po_8VuCr2i7WnG65d4TNgZO19fT",
    amount: 490,
    startDate: new Date("2024-11-01"),
    endDate: new Date("2024-11-30"),
  },
}: {
  email: string;
  program: {
    id: string;
    name: string;
    logo: string | null;
  };
  payout: {
    id: string;
    amount: number;
    startDate?: Date | null;
    endDate?: Date | null;
  };
}) {
const t = useTranslations("partner-payout-sent");

  const saleAmountInDollars = currencyFormatter(payout.amount / 100, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const startDate = payout.startDate
    ? formatDate(payout.startDate, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  const endDate = payout.endDate
    ? formatDate(payout.endDate, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <Html>
      <Head />
      <Preview>{t('headings.payment-received')}</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-10 max-w-[600px] rounded border border-solid border-neutral-200 px-10 py-5">
            <Section className="mt-8">
              <Img
                src={program.logo || "https://assets.dub.co/logo.png"}
                height="32"
                alt={program.name}
              />
            </Section>

            <Heading className="mx-0 my-7 p-0 text-lg font-medium text-black">{t('headings.payment-received')}</Heading>

            <Text className="text-sm leading-6 text-neutral-600">
              {t.rich('messages.payout-amount', {
      component0: (chunks) => <strong className="text-black">{program.name}</strong>,
      component1: (chunks) => <strong className="text-black">{saleAmountInDollars}</strong>
    })}
              {startDate && endDate ? (
                <>
                  {t.rich('messages.sales-period', {
      component0: (chunks) => <strong className="text-black">{startDate}</strong>,
      component1: (chunks) => <strong className="text-black">{endDate}</strong>
    })}
                  
                  </>
              ) : (
                "."
              )}
            </Text>
            <Text className="text-sm leading-6 text-neutral-600">{t('messages.funds-transfer-status')}</Text>

            <Section className="mb-12 mt-8">
              <Link
                className="rounded-lg bg-neutral-900 px-4 py-3 text-[12px] font-semibold text-white no-underline"
                href={`https://partners.dub.co/settings/payouts?payoutId=${payout.id}`}
              >{t('buttons.view-payout')}</Link>
            </Section>
            <Footer email={email} />
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

export default PartnerPayoutSent;
