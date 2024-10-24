"use client";
import {
  Container,
  EmptyServices,
  TabContainer,
  TabItem,
} from "./client.tyles";
import useOrder from "@/hooks/useOrder";
import OrderList from "@/component/orderListing/OrderList";
import LoaderComponent from "@/app/loading";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import SubscriptionList from "@/component/subscriptionList/SubscriptionList";
import RequestList from "@/component/requestList/RequestList";
import { useSearchParams } from "next/navigation"; // Import useSearchParams

interface TabProps {
  tabs: { title: string; content: React.ReactNode }[];
  defaultTab?: string;
}

const Tab: React.FC<TabProps> = ({ tabs, defaultTab }) => {
  const [activeTab, setActiveTab] = useState<string>(
    defaultTab ? defaultTab : tabs[0].title
  );

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    // Update activeTab when defaultTab changes
    if (defaultTab) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab]);

  return (
    <div>
      <TabContainer>
        {tabs.map((tab, index) => (
          <TabItem
            key={index}
            active={activeTab === tab.title}
            onClick={() => handleTabClick(tab.title)}
          >
            {tab.title}
          </TabItem>
        ))}
      </TabContainer>
      {/* Render the content based on the active tab */}
      {tabs.map((tab, index) => (
        <div
          key={index}
          style={{ display: activeTab === tab.title ? "block" : "none" }}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
};

const ClientDashboard = () => {
  const { data: session } = useSession();
  const { isSubmitting, orders, getOrders } = useOrder();
  const searchParams = useSearchParams(); // Use useSearchParams to get query parameters
  const tabName = searchParams.get("tabName"); // Get tabName from query params

  useEffect(() => {
    getOrders();
  }, []);

  const tabs = [
    {
      title: "Orders",
      content: (
        <>
          {session && orders.length >= 1 ? (
            <OrderList />
          ) : (
            <EmptyServices>
              <div className="image"></div>
              <h3>Oh No!</h3>
              <p>You have no order yet.</p>
            </EmptyServices>
          )}
        </>
      ),
    },
    {
      title: "Subscriptions",
      content: (
        <div>
          <SubscriptionList />
        </div>
      ),
    },
    {
      title: "Requests",
      content: (
        <div>
          <RequestList />
        </div>
      ),
    },
  ];

  return (
    <Container>
      <Tab tabs={tabs} defaultTab={tabName ? tabName : "Orders"} />
    </Container>
  );
};

export default ClientDashboard;
