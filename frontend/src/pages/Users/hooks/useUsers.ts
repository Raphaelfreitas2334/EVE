import { useMemo, useState } from "react";

import {
    users,
    type User,
} from "../data/mockUsers";

const useUsers = () => {
    const [search, setSearch] = useState("");
    const [profile, setProfile] = useState("");
    const [status, setStatus] = useState("");
    const [course, setCourse] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const profileOptions = useMemo(
        () => [
            ...new Set(
                users.map((user) => user.profile)
            ),
        ],
        [],
    );

    const statusOptions = useMemo(
        () => [
            ...new Set(
                users.map((user) => user.status)
            ),
        ],
        [],
    );

    const courseOptions = useMemo(
        () => [
            ...new Set(
                users
                    .map((user) => user.course)
                    .filter((course) => course !== "Todos"),
            ),
        ],
        [],
    );

    const filteredUsers = useMemo(() => {
        const normalizedSearch = search
            .trim()
            .toLowerCase();

        return users.filter((user) => {
            const matchesSearch =
                !normalizedSearch ||
                user.name
                    .toLowerCase()
                    .includes(normalizedSearch) ||
                user.email
                    .toLowerCase()
                    .includes(normalizedSearch);

            const matchesProfile =
                !profile ||
                user.profile === profile;

            const matchesStatus =
                !status ||
                user.status === status;

            const matchesCourse =
                !course ||
                user.course === course ||
                user.course === "Todos";

            return (
                matchesSearch &&
                matchesProfile &&
                matchesStatus &&
                matchesCourse
            );
        });
    }, [
        search,
        profile,
        status,
        course,
    ]);

    const totalItems = filteredUsers.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / pageSize),
    );

    const safePage = Math.min(
        currentPage,
        totalPages,
    );

    const startIndex =
        (safePage - 1) * pageSize;

    const rows = filteredUsers.slice(
        startIndex,
        startIndex + pageSize,
    );

    const startItem =
        totalItems === 0
            ? 0
            : startIndex + 1;

    const endItem = Math.min(
        startIndex + pageSize,
        totalItems,
    );

    const clearFilters = () => {
        setSearch("");
        setProfile("");
        setStatus("");
        setCourse("");
        setCurrentPage(1);
    };

    const handleSearchChange = (
        value: string,
    ) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleProfileChange = (
        value: string,
    ) => {
        setProfile(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (
        value: string,
    ) => {
        setStatus(value);
        setCurrentPage(1);
    };

    const handleCourseChange = (
        value: string,
    ) => {
        setCourse(value);
        setCurrentPage(1);
    };

    const handlePageChange = (
        page: number,
    ) => {
        setCurrentPage(
            Math.max(
                1,
                Math.min(page, totalPages),
            ),
        );
    };

    const handlePageSizeChange = (
        value: number,
    ) => {
        setPageSize(value);
        setCurrentPage(1);
    };

    const table = {
        rows,
        currentPage: safePage,
        pageSize,
        totalItems,
        totalPages,
        startItem,
        endItem,
        hasPrevious: safePage > 1,
        hasNext: safePage < totalPages,
        setCurrentPage: handlePageChange,
        setPageSize: handlePageSizeChange,
    };

    return {
        users: filteredUsers,
        rows,
        table,

        search,
        profile,
        status,
        course,

        profileOptions,
        statusOptions,
        courseOptions,

        setSearch: handleSearchChange,
        setProfile: handleProfileChange,
        setStatus: handleStatusChange,
        setCourse: handleCourseChange,

        clearFilters,
    };
};

export default useUsers;