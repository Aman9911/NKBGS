"use client";
import Container from "@/app/components/client/Container";
import InfrastructureFullPage from "@/app/components/client/Infrastructure/InfrastructureFullPage";
import PageHeader from "@/app/components/ui/PageHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import infrastructureService from "@/appwrite/appwriteInfrastructure";
import { useEffect, useState } from "react";

const Data = ({ params }) => {
  const id = decodeURIComponent(params.data || "");
  const [infrastructure, setInfrastructure] = useState(null);
  const [allFacilities, setAllFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    infrastructureService
      .getInfrastructure()
      .then((infra) => {
        if (infra?.documents?.length) {
          setAllFacilities(infra.documents);
          const normalizedParam = id.split("_").join(" ").toLowerCase();
          const matched = infra.documents.find(
            (value) =>
              value.title?.toLowerCase() === normalizedParam ||
              value.title === id.replace("_", " ")
          );
          setInfrastructure(matched || null);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch infrastructure details:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    const formattedTitle = id.split("_").join(" ");
    return (
      <Container>
        <PageHeader
          eyebrow="Campus & Facilities"
          title={formattedTitle || "Campus Infrastructure"}
          subtitle="World-class learning spaces designed for curiosity, safety, and academic excellence at N.K. Bagrodia Global School."
        />
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap gap-2 bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] p-2">
              {[1, 2, 3, 4, 5].map((pill) => (
                <SkeletonBlock key={pill} className="h-9 w-24" />
              ))}
            </div>
          </div>
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <SkeletonBlock className="lg:col-span-6 aspect-[16/11] w-full" />
            <div className="lg:col-span-6 space-y-4">
              <SkeletonBlock className="h-4 w-32" />
              <SkeletonBlock className="h-8 w-56" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <SkeletonBlock className="h-4 w-4/6" />
            </div>
          </div>
        </div>
      </Container>
    );
  }

  if (!infrastructure) {
    return (
      <Container>
        <PageHeader
          eyebrow="Campus & Facilities"
          title="Infrastructure"
          subtitle="Explore our campus learning spaces and student facilities."
        />
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white">
              Facility details not found
            </h2>
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              Please return to the home page or explore another campus facility.
            </p>
            <div className="pt-2">
              <LuxuryButton href="/" variant="primary">
                Return to Home
              </LuxuryButton>
            </div>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <InfrastructureFullPage
        heading={infrastructure.title}
        content={infrastructure.editorContent}
        pic={infrastructure.thumbnail}
        allFacilities={allFacilities}
      />
    </Container>
  );
};

export default Data;
