export default function DashboardHome({ profile }) {
  return (
    <div>
      <h1>Welcome to your Dashboard!</h1>
      <p>Your creator account is ready.</p>
      <p>Username: @{profile?.username}</p>
    </div>
  );
}
