// app/(auth)/reset-password/[token]/page.tsx

import ResetPassword from "@/containers/resetPassword/ResetPassword";

const Page = ({
  params,
  searchParams,
}: {
  params: { token: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) => {
  return (
    <div>
      {/* Pass the token from params */}
      <ResetPassword token={params.token} />
    </div>
  );
};

export default Page;