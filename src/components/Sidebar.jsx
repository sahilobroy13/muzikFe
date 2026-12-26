import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { usePlayer } from "../context/playerContext";
import {
  Home as HomeIcon,
  Search,
  Library,
  Plus,
  LogOut,
  UserRound,
} from "lucide-react";

const Sidebar = () => {
  const navigate = useNavigate();
  const { user, clearToken } = useAuth();
  const { setQueueOpen } = usePlayer();
  const displayName =
    user?.username || user?.name || user?.email?.split("@")[0] || "Listener";

  return (
    <aside
      className="
        fixed
        left-0
        right-0
        bottom-[76px]
        z-40
        flex
        h-12
        items-center
        border-t
        border-[#202329]
        bg-[#0d0f13]
        text-[#a8abb2]
        lg:flex
        lg:bottom-auto
        lg:right-auto
        lg:top-0
        lg:h-screen
        lg:w-[224px]
        lg:flex-col
        lg:items-stretch
        lg:border-r
        lg:border-t-0
      "
    >
      {/* ================= LOGO ================= */}

      <div className="hidden h-[58px] items-center px-4 lg:flex">
        <div className="flex items-center gap-2">
          <div className="flex h-5 items-center gap-[3px]">
            <span className="h-2 w-[3px] rounded-full bg-[#ed704d]" />
            <span className="h-5 w-[3px] rounded-full bg-[#ed704d]" />
            <span className="h-3.5 w-[3px] rounded-full bg-[#ed704d]" />
            <span className="h-2 w-[3px] rounded-full bg-[#ed704d]" />
          </div>

          <span className="text-sm font-bold tracking-tight text-white">
            Muzik
          </span>

          <span className="text-[8px] text-[#7c8088]">
            Muzik
          </span>
        </div>
      </div>


      {/* ================= NAVIGATION ================= */}

      <nav
        className="flex h-full w-full items-center justify-around px-1 lg:block lg:h-auto lg:px-2"
        onClick={() => setQueueOpen(false)}
      >

        <SidebarItem
          icon={<HomeIcon size={13} />}
          label="Home"
          to="/home"
        />

        <SidebarItem
          icon={<Search size={13} />}
          label="Search"
          to="/search"
        />

        <SidebarItem
          icon={<Library size={13} />}
          label="Your Library"
          to="/library"
        />

      </nav>


      {/* ================= PLAYLISTS ================= */}

      <div
        className="mt-6 hidden px-3 lg:block"
        onClick={() => setQueueOpen(false)}
      >

        <div className="mb-2 flex items-center justify-between">

          <p className="
            text-[8px]
            font-semibold
            uppercase
            tracking-[0.8px]
            text-[#656970]
          ">
            Playlists
          </p>

          <button
            className="
              text-[#777b83]
              transition
              hover:text-white
            "
            aria-label="Open your library"
            title="Open your library"
            onClick={() => navigate("/library")}
          >
            <Plus size={13} />
          </button>

        </div>


        <div className="space-y-0.5">

          <PlaylistItem label="Liked Songs" />
          <PlaylistItem label="Late Night Coding" />
          <PlaylistItem label="Warm Analog Sessions" />
          <PlaylistItem label="Lo-Fi Architecture" />
          <PlaylistItem label="Nordic Ambient" />

        </div>

      </div>


      {/* ================= USER ================= */}

      <div
        className="
          mt-auto
          hidden
          border-t
          border-[#202329]
          p-3
          lg:block
        "
      >

        <div className="flex items-center gap-2.5">

          <div
            className="
              flex
              h-7
              w-7
              items-center
              justify-center
              rounded-full
              bg-[#272a30]
              text-[#d5d6d9]
            "
          >
            <UserRound size={13} />
          </div>


          <div className="min-w-0 flex-1">

            <p className="
              truncate
              text-[10px]
              font-semibold
              text-white
            ">
              {displayName}
            </p>

            <p className="
              truncate
              text-[8px]
              text-[#696d75]
            ">
              Premium Hi-Fi
            </p>

          </div>


          <button
            className="text-[#6c7078] hover:text-white"
            aria-label="Log out"
            title="Log out"
            onClick={() => {
              clearToken();
              navigate("/login");
            }}
          >
            <LogOut size={13} />
          </button>

        </div>

      </div>

    </aside>
  );
};


/* ================= SIDEBAR ITEM ================= */

const SidebarItem = ({ icon, label, to }) => {
  return (
    <NavLink
      to={to}
      end={to === "/home"}
      className={({ isActive }) => `
        flex
        h-full
        flex-1
        lg:w-full
        items-center
        justify-center
        gap-2.5
        rounded
        px-1
        text-left
        text-[8px]
        font-medium
        transition
        lg:h-8
        lg:flex-none
        lg:justify-start
        lg:gap-2.5
        lg:rounded-[4px]
        lg:px-3
        lg:text-[10px]

        ${
          isActive
            ? "bg-[#e96c49] text-[#17191c]"
            : "text-[#9da0a7] hover:bg-[#17191c] hover:text-white"
        }
      `}
    >
      {icon}

      <span>{label}</span>
    </NavLink>
  );
};


/* ================= PLAYLIST ITEM ================= */

const PlaylistItem = ({ label }) => {
  return (
    <NavLink
      to={`/library?playlist=${encodeURIComponent(label)}`}
      className="
        flex
        w-full
        items-center
        rounded
        px-2
        py-1.5
        text-left
        text-[9px]
        text-[#9a9da4]
        transition
        hover:bg-[#17191c]
        hover:text-white
      "
    >
      {label}
    </NavLink>
  );
};

export default Sidebar;