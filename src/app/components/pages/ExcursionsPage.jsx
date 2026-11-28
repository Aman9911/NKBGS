"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import EditorialStoryList, {
  EditorialStorySkeleton,
} from "@/app/components/ui/EditorialStoryList";
import excursionsService from "@/appwrite/appwriteExcursions";
import React, { useEffect, useState } from "react";

const ExcursionsPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    excursionsService
      .getExcursions()
      .then((data) => {
        if (data?.documents) {
          setDevelopment(data.documents.reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch Excursions data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Container>
      <PageHeader
        eyebrow="Experiential Learning"
        title="Excursions &amp; Field Trips"
        subtitle="Educational journeys that connect classroom knowledge with real-world discovery."
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {loading ? (
          <EditorialStorySkeleton />
        ) : (
          <EditorialStoryList
            items={development}
            itemLabel="Excursion"
            emptyMessage="No excursions published yet."
          />
        )}
      </div>
    </Container>
  );
};

export default ExcursionsPage;
