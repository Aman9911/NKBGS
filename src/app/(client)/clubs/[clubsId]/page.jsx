import ActivityDetailView from "@/app/components/pages/ActivityDetailView";

const ClubsId = ({ params }) => {
  return <ActivityDetailView id={params.clubsId} kind="club" />;
};

export default ClubsId;
