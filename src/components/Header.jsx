import { useState } from "react";
import UserMenu from "./UserMenu";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="header-bar">
        <div className="header-title">Awesome Kanban Board</div>
        <div
          className="user"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={open}
        >
          <img className="avatar" src="/user-avatar.png" alt="User avatar" />
          <div className={`caret ${open ? "up" : ""}`} aria-hidden />
          {open && <UserMenu />}
        </div>
      </div>
    </header>
  );
}
