import ResetPassword from "@/containers/resetPassword/ResetPassword";

interface PageProps {
  params: { token: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

const Page = ({ params, searchParams }: PageProps) => {

    if (!params.token) {
      return <div>Error: Token is missing!</div>;
    }

  return (
    <div>
      {/* Pass the token from params */}
      <ResetPassword token={params.token} />
    </div>
  );
};

export default Page;
