"use client";
import { useTranslations } from "next-intl";


import { onboardPartnerAction } from "@/lib/actions/partners/onboard-partner";
import { onboardPartnerSchema } from "@/lib/zod/schemas/partners";
import { CountryCombobox } from "@/ui/partners/country-combobox";
import { Partner } from "@dub/prisma/client";
import {
  Button,
  buttonVariants,
  FileUpload,
  ToggleGroup,
  useEnterSubmit,
  useMediaQuery,
} from "@dub/ui";
import { cn } from "@dub/utils/src/functions";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useAction } from "next-safe-action/hooks";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import ReactTextareaAutosize from "react-textarea-autosize";
import { toast } from "sonner";
import { z } from "zod";

type FormData = z.infer<typeof onboardPartnerSchema>;

export function OnboardingForm({
  partner,
}: {
  partner?: Partial<
    Pick<
      Partner,
      | "name"
      | "description"
      | "country"
      | "image"
      | "profileType"
      | "companyName"
      | "payoutsEnabledAt"
    >
  > | null;
}) {
const t = useTranslations("partner-onboarding-form");

  const router = useRouter();
  const { isMobile } = useMediaQuery();
  const [accountCreated, setAccountCreated] = useState(false);
  const { data: session, update: refreshSession } = useSession();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormData>({
    defaultValues: {
      name: partner?.name ?? undefined,
      description: partner?.description ?? undefined,
      country: partner?.country ?? undefined,
      image: partner?.image ?? undefined,
      profileType: partner?.profileType ?? "individual",
      companyName: partner?.companyName ?? undefined,
    },
  });

  const { name, image, profileType } = watch();

  useEffect(() => {
    if (session?.user) {
      !name && setValue("name", session.user.name ?? "");
      !image && setValue("image", session.user.image ?? "");
    }
  }, [session?.user, name, image]);

  // refresh the session after the Partner account is created
  useEffect(() => {
    if (accountCreated) {
      refreshSession();
    }
  }, [accountCreated, refreshSession]);

  const { executeAsync, isPending } = useAction(onboardPartnerAction, {
    onSuccess: () => {
      setAccountCreated(true);
      router.push("/onboarding/online-presence");
    },
    onError: ({ error, input }) => {
      toast.error(error.serverError);
      reset(input);
    },
  });

  const formRef = useRef<HTMLFormElement>(null);
  const { handleKeyDown } = useEnterSubmit(formRef);

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(async (data) => await executeAsync(data))}
      className="flex w-full flex-col gap-4 text-left"
    >
      <label>
        <span className="text-sm font-medium text-neutral-800">{t('labels.full-name')}</span>
        <input
          type="text"
          className={cn(
            "mt-2 block w-full rounded-md read-only:bg-neutral-100 read-only:text-neutral-500 focus:outline-none sm:text-sm",
            errors.name
              ? "border-red-300 pr-10 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500"
              : "border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-neutral-500 focus:ring-neutral-500",
          )}
          autoFocus={!isMobile && !errors.name}
          {...register("name", {
            required: true,
          })}
        />
      </label>

      <label>
        <span className="text-sm font-medium text-neutral-800">{t('labels.profile-image')}</span>
        <div className="flex items-center gap-5">
          <Controller
            control={control}
            name="image"
            rules={{ required: true }}
            render={({ field }) => (
              <FileUpload
                accept="images"
                className={cn(
                  "mt-2 size-20 rounded-full border border-neutral-300",
                  errors.image && "border-0 ring-2 ring-red-500",
                )}
                iconClassName="size-5"
                previewClassName="size-10 rounded-full"
                variant="plain"
                imageSrc={field.value}
                readFile
                onChange={({ src }) => field.onChange(src)}
                content={null}
                maxFileSizeMB={2}
                targetResolution={{ width: 160, height: 160 }}
              />
            )}
          />
          <div>
            <div
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "flex h-7 w-fit cursor-pointer items-center rounded-md border px-2 text-xs",
              )}
            >{t('buttons.upload-image')}</div>
            <p className="mt-1.5 text-xs text-neutral-500">{t('descriptions.recommended-image-size')}</p>
          </div>
        </div>
      </label>

      <label>
        <span className="text-sm font-medium text-neutral-800">{t('labels.country')}</span>
        <Controller
          control={control}
          name="country"
          rules={{ required: true }}
          render={({ field }) => (
            <CountryCombobox
              {...field}
              disabledTooltip={
                partner?.payoutsEnabledAt
                  ? "Since you've already received payouts, you cannot change your country. Contact support if you need to update your country."
                  : undefined
              }
              error={errors.country ? true : false}
            />
          )}
        />
        <p className="mt-1.5 text-xs text-neutral-500">{t('descriptions.country-immutable-warning')}</p>
      </label>

      <label>
        <span className="text-sm font-medium text-neutral-800">{t.rich('labels.description-with-optional', {
      component0: (chunks) => <span className="font-normal text-neutral-500">{chunks}</span>
    })}
        </span>
        <ReactTextareaAutosize
          className={cn(
            "mt-2 block w-full rounded-md focus:outline-none sm:text-sm",
            errors.description
              ? "border-red-300 pr-10 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500"
              : "border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-neutral-500 focus:ring-neutral-500",
          )}
          placeholder={t('placeholders.description-content-types')}
          minRows={3}
          onKeyDown={handleKeyDown}
          {...register("description")}
        />
      </label>

      <LayoutGroup>
        <div>
          <span className="text-sm font-medium text-neutral-800">{t('labels.profile-type')}</span>
          <div className="mt-2">
            <ToggleGroup
              options={[
                {
                  value: "individual",
                  label: "Individual",
                },
                {
                  value: "company",
                  label: "Company",
                },
              ]}
              selected={profileType}
              selectAction={(option: "individual" | "company") => {
                if (!partner?.payoutsEnabledAt) {
                  setValue("profileType", option);
                }
              }}
              className={cn(
                "flex w-full items-center gap-0.5 rounded-lg border-neutral-300 bg-neutral-100 p-0.5",
                partner?.payoutsEnabledAt && "cursor-not-allowed opacity-70",
              )}
              optionClassName={cn(
                "h-9 flex items-center justify-center rounded-lg flex-1",
                partner?.payoutsEnabledAt && "pointer-events-none",
              )}
              indicatorClassName="bg-white"
            />
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          {profileType === "company" && (
            <motion.div
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                opacity: { duration: 0.2 },
                layout: { duration: 0.3, type: "spring" },
              }}
            >
              <label>
                <span className="text-sm font-medium text-neutral-800">{t('labels.legal-company-name')}</span>
                <input
                  type="text"
                  className={cn(
                    "mt-2 block w-full rounded-md read-only:bg-neutral-100 read-only:text-neutral-500 focus:outline-none sm:text-sm",
                    errors.companyName
                      ? "border-red-300 pr-10 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500"
                      : "border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:border-neutral-500 focus:ring-neutral-500",
                  )}
                  readOnly={!!partner?.companyName || !!errors.companyName}
                  {...register("companyName", {
                    required: profileType === "company",
                  })}
                />
                <p className="mt-1.5 text-xs text-neutral-500">{t('descriptions.company-name-immutable-warning')}</p>
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div layout>
          <Button
            type="submit"
            text={t('buttons.continue')}
            className="mt-2"
            loading={isPending || isSubmitting || isSubmitSuccessful}
          />
        </motion.div>
      </LayoutGroup>
    </form>
  );
}
