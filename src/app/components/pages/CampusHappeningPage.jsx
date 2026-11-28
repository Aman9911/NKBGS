"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import EditorialStoryList, {
  EditorialStorySkeleton,
} from "@/app/components/ui/EditorialStoryList";
import campusHappeningService from "@/appwrite/appwriteCampusHappening";
import { useEffect, useState } from "react";

const CampusHappeningPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    campusHappeningService
      .getCampusHappening()
      .then((data) => {
        if (data?.documents) {
          setDevelopment(data.documents.reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch Campus Happening data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Container>
      <PageHeader
        eyebrow="Campus Life"
        title="Campus Happenings"
        subtitle="Celebrations, workshops, and vibrant student engagements across our campus."
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {loading ? (
          <EditorialStorySkeleton />
        ) : (
          <EditorialStoryList
            items={development}
            itemLabel="Happening"
            emptyMessage="No campus happenings published yet."
          />
        )}
      </div>
    </Container>
  );
};

export default CampusHappeningPage;
