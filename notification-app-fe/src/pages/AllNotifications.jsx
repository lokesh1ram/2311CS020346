import NotificationCard from "../components/NotificationCard";

function AllNotifications() {

  const notifications = [
    {
      id: 1,
      title: "Placement Drive 2026",
      message: "ABC Company is hiring Software Engineers.",
      type: "Placement",
    },
    {
      id: 2,
      title: "Semester Results",
      message: "Results for Semester 6 are now available.",
      type: "Result",
    },
    {
      id: 3,
      title: "Tech Fest",
      message: "College Tech Fest starts on 15th July.",
      type: "Event",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Notifications</h2>

      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
        />
      ))}
    </div>
  );
}

export default AllNotifications;