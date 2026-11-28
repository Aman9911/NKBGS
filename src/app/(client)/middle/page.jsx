import PrimaryMiddleAssessment from "@/app/components/client/PrimaryMiddleAssessment";

export const metadata = {
  title: "Middle",
};

const Middle = () => {
  return (
    <PrimaryMiddleAssessment
      wingTitle="Middle School — Assessment & Promotion Criteria"
      subtitle="Class VIII examination and promotion framework issued by the Directorate of Education, Delhi (Classes VI & VII follow the same pattern)."
      classLabel="Class VIII"
      noteText="Assessment of Classes VI & VII will be done on the same examination pattern as of Class VIII."
    />
  );
};

export default Middle;
