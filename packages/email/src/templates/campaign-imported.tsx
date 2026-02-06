import { useTranslations } from "next-intl";
import { DUB_WORDMARK } from "@dub/utils";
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

export function CampaignImported({
  email = "panic@thedis.co",
  provider = "Rewardful",
  workspace = {
    slug: "acme",
  },
  program = {
    id: "prog_CYCu7IMAapjkRpTnr8F1azjN",
    name: "Cal",
  },
}: {
  email: string;
  provider: "Rewardful";
  workspace: {
    slug: string;
  };
  program: {
    id: string;
    name: string;
  };
}) {
const t = useTranslations("campaign-imported-email");

  return (
    <Html>
      <Head />
      <Preview>{t('preview.campaign-imported', { "provider": provider })}</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-10 max-w-[600px] rounded border border-solid border-neutral-200 px-10 py-5">
            <Section className="mb-8 mt-6">
              <Img src={DUB_WORDMARK} height="32" alt={t('alt.dub-logo')} />
            </Section>
            <Heading className="mx-0 my-7 p-0 text-lg font-medium text-black">{t('headings.campaign-imported', { "provider": provider })}</Heading>
            <Text className="text-sm leading-6 text-black">{t.rich('messages.import-success', {
      provider,
      programName,
      component0: (chunks) => <Link
                href={`https://app.dub.co/${workspace.slug}/programs/${program.id}/partners`}
                className="font-medium text-blue-600 no-underline"
              >
                </Link>
    })}
              </Text>
            <Footer email={email} />
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

export default CampaignImported;
