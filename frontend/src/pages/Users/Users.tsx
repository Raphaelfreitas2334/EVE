import "./Users.css";

import {
    useState,
} from "react";

import UsersHeader from "./components/UsersHeader/UsersHeader";
import UsersFilters from "./components/UsersFilters/UsersFilters";
import UsersTable from "./components/UsersTable/UsersTable";
import UserModal from "./components/UserModal/UserModal";

import useUsers from "./hooks/useUsers";

const Users = () => {
    const {
      search,
      profile,
      status,
      course,

      profileOptions,
      statusOptions,
      courseOptions,

      rows,
      users,
      table,

      setSearch,
      setProfile,
      setStatus,
      setCourse,
  } = useUsers();

    const [
        isCreateUserOpen,
        setIsCreateUserOpen,
    ] = useState(false);

    return (
        <main className="users-page">

            <UsersHeader
                onCreateUser={() =>
                    setIsCreateUserOpen(true)
                }
            />

            <UsersFilters
                search={search}
                profile={profile}
                status={status}
                course={course}

                profileOptions={profileOptions}
                statusOptions={statusOptions}
                courseOptions={courseOptions}

                onSearchChange={setSearch}
                onProfileChange={setProfile}
                onStatusChange={setStatus}
                onCourseChange={setCourse}
            />

            <UsersTable
                rows={rows}
                allRows={users}
                table={table}
            />

            <UserModal
                open={isCreateUserOpen}
                onClose={() => setIsCreateUserOpen(false)}
            />

        </main>
    );
};

export default Users;
