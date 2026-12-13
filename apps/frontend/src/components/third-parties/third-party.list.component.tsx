'use client';

import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import useSWR from 'swr';
import React, { FC, useCallback, useState } from 'react';
import { Button } from '@gitroom/react/form/button';
import { useRouter } from 'next/navigation';
import { useModals } from '@gitroom/frontend/components/layout/new-modal';
import { FieldValues, FormProvider, useForm } from 'react-hook-form';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { Input } from '@gitroom/react/form/input';
import clsx from 'clsx';
import { useToaster } from '@gitroom/react/toaster/toaster';
import { ModalWrapperComponent } from '@gitroom/frontend/components/new-launch/modal.wrapper.component';

export const ApiModal: FC<{
  identifier: string;
  title: string;
  fields?: {
    name: string;
    description: string;
    type: string;
    placeholder: string;
  }[];
  guide?: string;
  update: () => void;
}> = (props) => {
  const { identifier, fields, guide, update } = props;
  const fetch = useFetch();
  const router = useRouter();
  const modal = useModals();
  const toaster = useToaster();
  const [loading, setLoading] = useState(false);
  const closePopup = useCallback(() => {
    modal.closeAll();
  }, []);

  const methods = useForm({
    mode: 'onChange',
  });

  const close = useCallback(() => {
    if (closePopup) {
      return closePopup();
    }
    modal.closeAll();
  }, []);

  const submit = useCallback(
    async (data: FieldValues) => {
      setLoading(true);
      const add = await fetch(`/third-party/${identifier}`, {
        method: 'POST',
        body: JSON.stringify({
          // more than one value: they are kept together as a JSON
          api: fields?.length
            ? JSON.stringify(
                fields.reduce(
                  (all, field) => ({
                    ...all,
                    [field.name]: data[field.name].trim(),
                  }),
                  {}
                )
              )
            : data.api?.trim(),
        }),
      });

      if (add.ok) {
        toaster.show(
          t('integration_added', 'Integration added successfully'),
          'success'
        );
        if (closePopup) {
          closePopup();
        } else {
          modal.closeAll();
        }
        router.refresh();
        if (update) update();
        return;
      }

      const { message } = await add.json();

      setLoading(false);

      // any of the values can be the wrong one
      if (fields?.length) {
        toaster.show(
          t(
            'integration_values_rejected',
            'The service did not accept these values, check them and try again'
          ),
          'warning'
        );
        return;
      }

      methods.setError('api', {
        message,
      });
    },
    [props]
  );

  const t = useT();

  return (
    <div className="relative">
      <FormProvider {...methods}>
        <form
          className="gap-[8px] flex flex-col"
          onSubmit={methods.handleSubmit(submit)}
        >
          {!!guide && (
            <a
              className="text-[13px] underline hover:opacity-80 pt-[10px]"
              href={guide}
              target="_blank"
            >
              {t('where_to_get_the_key', 'Where do I get the key?')}
            </a>
          )}
          {fields?.length ? (
            fields.map((field) => (
              <Input
                key={field.name}
                label={field.description}
                translationKey={`third_party_field_${field.name}`}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                autoComplete="off"
                required={true}
              />
            ))
          ) : (
            <div className="pt-[10px]">
              <Input label="API Key" name="api" />
            </div>
          )}
          <div>
            <Button loading={loading} type="submit">
              {t('add_integration', 'Add Integration')}
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

const ThirdPartyPlan: FC<{ plan: 'free' | 'limited' | 'credits' }> = ({
  plan,
}) => {
  const t = useT();

  return (
    <div
      className={clsx(
        'px-[10px] h-[24px] rounded-full text-[12px] font-[600] flex items-center whitespace-nowrap',
        plan === 'credits'
          ? 'bg-orange-500/20 text-orange-400'
          : 'bg-green-500/20 text-green-400'
      )}
    >
      {plan === 'free'
        ? t('plan_free', 'Free')
        : plan === 'limited'
        ? t('plan_free_limited', 'Free with a limit')
        : t('plan_credits', 'Paid with credits')}
    </div>
  );
};

export const ThirdPartyListComponent: FC<{
  reload: () => void;
  connected?: string[];
}> = (props) => {
  const fetch = useFetch();
  const modals = useModals();
  const t = useT();
  const { reload, connected } = props;

  const integrationsList = useCallback(async () => {
    return (await fetch('/third-party/list')).json();
  }, []);

  const { data } = useSWR('third-party-list', integrationsList, {
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
    revalidateIfStale: false,
    revalidateOnMount: true,
    refreshWhenHidden: false,
    refreshWhenOffline: false,
  });

  const addApiKey = useCallback(
    (title: string, identifier: string, fields?: any[], guide?: string) =>
      () => {
        modals.openModal({
          title: t('top_title_add_api_key_for', `Add API key for ${title}`, {
            name: title,
            interpolation: { escapeValue: false },
          }),
          withCloseButton: false,
          children: (
            <ApiModal
              identifier={identifier}
              title={title}
              fields={fields}
              guide={guide}
              update={reload}
            />
          ),
        });
      },
    []
  );

  // Installed on the other platform, not connected here with an API key.
  // noopener: the page it ends on closes itself when it has an opener
  const install = useCallback(
    (installUrl: string) => () => {
      window.open(installUrl, '_blank', 'noopener,noreferrer');
    },
    []
  );

  return (
    <div className="grid grid-cols-4 tablet:grid-cols-3 mobile:!grid-cols-2 gap-[10px] justify-items-center justify-center">
      {data?.map((p: any) => (
        <div
          onClick={
            p.installUrl
              ? install(p.installUrl)
              : addApiKey(p.title, p.identifier, p.fields, p.guide)
          }
          key={p.identifier}
          className="w-full h-full p-[20px] mobile:p-[14px] min-h-[100px] text-[14px] bg-newTableHeader hover:bg-newTableBorder rounded-[8px] transition-all text-textColor relative flex flex-col gap-[15px] cursor-pointer"
        >
          <div className="flex items-center justify-between gap-[8px] flex-wrap">
            <img
              className="w-[32px] h-[32px]"
              src={`/icons/third-party/${p.identifier}.png`}
            />
            {!!p.plan && <ThirdPartyPlan plan={p.plan} />}
          </div>
          <div className="whitespace-pre-wrap text-left text-lg">{p.title}</div>
          {p.singleKey && connected?.includes(p.identifier) && (
            <div className="text-left text-[13px] font-[600] text-green-400">
              ✓ {t('integration_connected', 'Connected')}
            </div>
          )}
          <div className="whitespace-pre-wrap text-left">
            {t(
              `third_party_${p.identifier}_description`,
              p.description as string
            )}
          </div>
          {!!p.planDetails && (
            <div className="whitespace-pre-wrap text-left text-[12px] text-newTextColor/60">
              {t(`third_party_${p.identifier}_plan`, p.planDetails as string)}
            </div>
          )}
          <div className="w-full flex mt-auto">
            {p.singleKey && connected?.includes(p.identifier) ? (
              <Button className="w-full" secondary={true}>
                {t('change_key', 'Change key')}
              </Button>
            ) : (
              <Button className="w-full">{t('add', 'Add')}</Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
