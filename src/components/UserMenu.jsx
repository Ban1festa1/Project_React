export default function UserMenu() {
  return (
    <div className="menu" role="menu">
      <a href="#profile" role="menuitem" tabIndex={0}>Profile</a>
      <a href="#logout" role="menuitem" tabIndex={0}>Log Out</a>
    </div>
  );
}
