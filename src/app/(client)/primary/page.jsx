import PrimaryMiddleAssessment from "@/app/components/client/PrimaryMiddleAssessment";

export const metadata = {
  title: "Primary",
};

const Primary = () => {
  return (
    <PrimaryMiddleAssessment
      wingTitle="Primary Wing — Assessment & Promotion Criteria"
      subtitle="Class V examination and promotion framework issued by the Directorate of Education, Delhi (Classes III & IV follow the same pattern)."
      classLabel="Class V"
      noteText="Assessment of Classes III & IV will be done on the same examination pattern as of Class V."
    />
  );
};

export default Primary;
