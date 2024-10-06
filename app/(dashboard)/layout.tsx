"use client";

import DashboardRoutes from "@/component/DasboardRoutes/DashBoardRoutes";
import LoaderComponent from "@/app/loading";
import useOrder from "@/hooks/useOrder";


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const { isSubmitting } = useOrder();

  if (isSubmitting) {
    return <LoaderComponent />;
  }

  return (
    <section>
      <DashboardRoutes />
      {children}
    </section>
  );
}
