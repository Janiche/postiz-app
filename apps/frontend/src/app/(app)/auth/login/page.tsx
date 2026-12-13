export const dynamic = 'force-dynamic';
import { Login } from '@gitroom/frontend/components/auth/login';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { internalFetch } from '@gitroom/helpers/utils/internal.fetch';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? 'Nowhen Archive' : 'Gitroom'} Login`,
  description: '',
};
export default async function Auth(params: {
  searchParams: Promise<{ returnUrl?: string }>;
}) {
  if (process.env.DISABLE_REGISTRATION !== 'true') {
    return <Login showRegister={true} />;
  }
  // registration stays open until the first account exists
  const { register } = await internalFetch('/auth/can-register')
    .then((res) => res.json())
    .catch(() => ({ register: false }));
  if (register) {
    const { returnUrl } = await params.searchParams;
    return redirect(
      returnUrl ? `/auth?returnUrl=${encodeURIComponent(returnUrl)}` : '/auth'
    );
  }
  return <Login showRegister={false} />;
}
