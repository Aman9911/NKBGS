import DisplayFeedback from "./client/DisplayFeedback";
import SectionHeader from "@/app/components/ui/SectionHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";

const Feedback = () => {
  return (
    <div className="w-full">
      <SectionHeader
        eyebrow="Community Voices"
        title="Parent &amp; Student Testimonials"
        subtitle="Reflections from our scholars and families on mentorship, academic rigour, and campus culture."
      />

      <DisplayFeedback />

      <div className="mt-4 text-center">
        <LuxuryButton href="/parentsFeedback" variant="secondary">
          Read Parent Feedback
        </LuxuryButton>
      </div>
    </div>
  );
};

export default Feedback;
