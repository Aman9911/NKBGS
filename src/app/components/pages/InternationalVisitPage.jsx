"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import EditorialStoryList, {
  EditorialStorySkeleton,
} from "@/app/components/ui/EditorialStoryList";
import internationalVisitService from "@/appwrite/appwriteInternationalVisit";
import React, { useEffect, useState } from "react";

const InternationalVisitPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    internationalVisitService
      .getInternationalVisit()
      .then((data) => {
        if (data?.documents) {
          setDevelopment(data.documents.reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch International Visit data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Container>
      <PageHeader
        eyebrow="Global Exposure"
        title="International Visits &amp; Exchanges"
        subtitle="Broadening global perspectives through cross-cultural programmes and international delegations."
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {loading ? (
          <EditorialStorySkeleton />
        ) : (
          <EditorialStoryList
            items={development}
            itemLabel="Visit"
            emptyMessage="No international visits published yet."
          />
        )}
      </div>
    </Container>
  );
};

export default InternationalVisitPage;
