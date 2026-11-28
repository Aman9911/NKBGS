import ActivityDetailView from "@/app/components/pages/ActivityDetailView";

const SportsId = ({ params }) => {
  return <ActivityDetailView id={params.sportsId} kind="sport" />;
};

export default SportsId;
