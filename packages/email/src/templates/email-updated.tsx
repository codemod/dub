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

export function EmailUpdated({
  oldEmail = "panic@thedis.co",
  newEmail = "panic@thedis.co",
}: {
  oldEmail: string;
  newEmail: string;
}) {
const t = useTranslations("email-updated");

  return (
    <Html>
      <Head />
      <Preview>{t('preview.email-updated')}</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-white font-sans">
          <Container className="mx-auto my-10 max-w-[600px] rounded border border-solid border-neutral-200 px-10 py-5">
            <Section className="mt-8">
              <Img src={DUB_WORDMARK} height="32" alt={t('branding.dub-alt-text')} />
            </Section>
            <Heading className="mx-0 my-7 p-0 text-lg font-medium text-black">{t('headings.email-changed')}</Heading>
            <Text className="mx-auto text-sm leading-6">{t.rich('messages.account-email-changed', {
      component0: (chunks) => <strong>{oldEmail}</strong>,
      component1: (chunks) => <strong>{newEmail}</strong>
    })}
              </Text>
            <Text className="text-sm leading-6 text-black">{t.rich('messages.unauthorized-change-help', {
      component0: (chunks) => <Link href="https://app.dub.co/account/settings">{chunks}</Link>
    })}
              </Text>
            <Text className="text-sm leading-6 text-black">{t('messages.old-email-notice')}</Text>
            <Footer email={oldEmail} />
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

export default EmailUpdated;
