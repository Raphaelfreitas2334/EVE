import "./EveDataTable.css";

import {
    Columns3,
    Download,
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    ListFilter,
    PanelsTopLeft,
    Redo2,
    Search,
    Undo2,
} from "lucide-react";

import {
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";

import EmptyState from "../EmptyState";

import TablePagination from "../TablePagination";

import EveTable, {
    EveTableBody,
    EveTableCell,
    EveTableHead,
    EveTableHeader,
    EveTableRow,
    EveTableToolbar,
} from "../Table";

import type {
    EveDataTableColumn,
    EveDataTableProps,
} from "./types";


/* ================================================================
   COMPONENT
================================================================ */

const EveDataTable = <
    T extends object
>({

    rowKey = "id",

    columns,

    rows,

    allRows,

    table,

    hoverRows = true,

    loading = false,

    actions,

    actionsTitle = "Ações",

    actionsWidth = "120px",

    emptyTitle =
        "Nenhum registro encontrado",

    emptyDescription =
        "Não existem registros para exibir.",

    emptyIcon,

    emptyAction,

}: EveDataTableProps<T>) => {


    /* ============================================================
       COLUNAS INICIAIS
    ============================================================ */

    const initialVisibleColumnKeys = columns
        .filter((column) => !column.hidden)
        .map((column) => String(column.key));
    const initialVisibleColumnSignature = JSON.stringify(initialVisibleColumnKeys);


    /* ============================================================
       COLUNAS VISÍVEIS
    ============================================================ */

    const [
        visibleColumnKeys,
        setVisibleColumnKeys,
    ] = useState<string[]>(
        initialVisibleColumnKeys,
    );

    const [
    searchTerm,
    setSearchTerm,
    ] = useState("");

    const [
        searchOpen,
        setSearchOpen,
    ] = useState(false);

    const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [sortState, setSortState] = useState<{
        key: string;
        direction: "asc" | "desc";
    } | null>(null);


    /* ============================================================
       SINCRONIZAÇÃO
    ============================================================ */

    useEffect(() => {

        setVisibleColumnKeys(
            JSON.parse(initialVisibleColumnSignature) as string[],
        );

    }, [
        initialVisibleColumnSignature,
    ]);


    /* ============================================================
       FILTRO DAS COLUNAS
    ============================================================ */

    const visibleColumns =
        useMemo(

            () =>
                columns.filter(
                    column =>
                        visibleColumnKeys.includes(
                            String(
                                column.key,
                            ),
                        ),
                ),

            [
                columns,
                visibleColumnKeys,
            ],

        );

    /* ============================================================
    PESQUISA GLOBAL
    ============================================================ */

    const sourceRows = allRows ?? rows;

    const filterableColumns = useMemo(
        () => columns.filter((column) =>
            sourceRows.some((row) => {
                const value = (row as Record<string, unknown>)[String(column.key)];
                return value !== null && value !== undefined &&
                    ["string", "number", "boolean"].includes(typeof value);
            }),
        ),
        [columns, sourceRows],
    );

    const filteredRows = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLocaleLowerCase("pt-BR");

        return sourceRows.filter((row) => {
            const record = row as Record<string, unknown>;
            const matchesSearch = !normalizedSearch || columns.some((column) => {
                const value = record[String(column.key)];
                return value !== null && value !== undefined &&
                    String(value).trim().toLocaleLowerCase("pt-BR").includes(normalizedSearch);
            });
            const matchesColumnFilters = Object.entries(columnFilters).every(
                ([key, selectedValue]) =>
                    !selectedValue || String(record[key] ?? "") === selectedValue,
            );

            return matchesSearch && matchesColumnFilters;
        });
    }, [sourceRows, columns, searchTerm, columnFilters]);

    const sortedRows = useMemo(() => {
        if (!sortState) {
            return filteredRows;
        }

        const { key, direction } = sortState;
        const multiplier = direction === "asc" ? 1 : -1;

        return [...filteredRows].sort((left, right) => {
            const leftValue = (left as Record<string, unknown>)[key];
            const rightValue = (right as Record<string, unknown>)[key];

            if (typeof leftValue === "number" && typeof rightValue === "number") {
                return (leftValue - rightValue) * multiplier;
            }

            return String(leftValue ?? "").localeCompare(
                String(rightValue ?? ""),
                "pt-BR",
                { numeric: true, sensitivity: "base" },
            ) * multiplier;
        });
    }, [filteredRows, sortState]);

    const pageSize = table?.pageSize ?? Math.max(filteredRows.length, 1);
    const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
    const currentPage = Math.min(table?.currentPage ?? 1, totalPages);
    const pageStart = (currentPage - 1) * pageSize;
    const displayedRows = allRows && table
        ? sortedRows.slice(pageStart, pageStart + pageSize)
        : sortedRows;

    const displayedTable = table && allRows
        ? {
            ...table,
            rows: displayedRows,
            currentPage,
            totalPages,
            totalItems: filteredRows.length,
            startItem: filteredRows.length === 0 ? 0 : pageStart + 1,
            endItem: Math.min(pageStart + pageSize, filteredRows.length),
            hasPrevious: currentPage > 1,
            hasNext: currentPage < totalPages,
        }
        : table;

    const resetPagination = () => {
        if (table?.currentPage !== 1) {
            table?.setCurrentPage(1);
        }
    };

    const handleColumnFilterChange = (key: string, value: string) => {
        setColumnFilters((current) => ({ ...current, [key]: value }));
        resetPagination();
    };

    const handleClearTableFilters = () => {
        setColumnFilters({});
        setSearchTerm("");
        resetPagination();
    };

    const handleSort = (key: string) => {
        setSortState((current) => ({
            key,
            direction: current?.key === key && current.direction === "asc" ? "desc" : "asc",
        }));
        resetPagination();
    };


    /* ============================================================
       COLUNAS FINAIS
    ============================================================ */

    const finalColumns =
        useMemo<
            EveDataTableColumn<T>[]
        >(

            () => {

                if (!actions) {

                    return visibleColumns;

                }


                return [

                    ...visibleColumns,

                    {

                        key:
                            "__actions",

                        title:
                            actionsTitle,

                        width:
                            actionsWidth,

                        align:
                            "center",

                    },

                ];

            },

            [
                visibleColumns,

                actions,

                actionsTitle,

                actionsWidth,
            ],

        );


    /* ============================================================
       GRID
    ============================================================ */

    const gridTemplateColumns =
        useMemo(

            () =>

                finalColumns
                    .map(
                        column =>
                            column.width ??
                            "minmax(0, 1fr)",
                    )
                    .join(" "),

            [
                finalColumns,
            ],

        );


    /* ============================================================
       TOGGLE COLUNA
    ============================================================ */

    const handleToggleColumn = (
        key: string,
    ) => {

        setVisibleColumnKeys(
            current => {

                if (
                    current.includes(key)
                ) {

                    return current.filter(
                        item =>
                            item !== key,
                    );

                }


                return [

                    ...current,

                    key,

                ];

            },
        );

    };


    /* ============================================================
       TOGGLE TODAS
    ============================================================ */

    const handleToggleAllColumns =
        () => {

            const selectableKeys =
                columns.map(
                    column =>
                        String(
                            column.key,
                        ),
                );


            const allVisible =
                selectableKeys.length > 0 &&
                selectableKeys.every(
                    key =>
                        visibleColumnKeys.includes(
                            key,
                        ),
                );


            if (allVisible) {

                setVisibleColumnKeys(
                    [],
                );

                return;

            }


            setVisibleColumnKeys(
                selectableKeys,
            );

        };


    /* ============================================================
       RESET
    ============================================================ */

    const handleResetColumns =
        () => {

            setVisibleColumnKeys(
                initialVisibleColumnKeys,
            );

        };


    /* ============================================================
       EXPORTAÇÃO CSV
    ============================================================ */

    const handleExportCsv = () => {

        if (
            filteredRows.length === 0 ||
            visibleColumns.length === 0
        ) {
            return;
        }


        const escapeCsvValue = (
            value: unknown,
        ) => {

            const text =
                value == null
                    ? ""
                    : String(value);


            return `"${text.replace(
                /"/g,
                '""',
            )}"`;

        };


        const header =
            visibleColumns
                .map(
                    column =>
                        escapeCsvValue(
                            column.title,
                        ),
                )
                .join(",");


        const body =
            filteredRows.map(
                row => {

                    const record =
                        row as Record<
                            string,
                            unknown
                        >;


                    return visibleColumns
                        .map(
                            column =>
                                escapeCsvValue(
                                    record[
                                        String(
                                            column.key,
                                        )
                                    ],
                                ),
                        )
                        .join(",");

                },
            );


        const csv =
            [
                header,
                ...body,
            ].join("\r\n");


        const blob =
            new Blob(
                [
                    "\uFEFF" + csv,
                ],
                {
                    type:
                        "text/csv;charset=utf-8;",
                },
            );


        const url =
            URL.createObjectURL(
                blob,
            );


        const link =
            document.createElement(
                "a",
            );


        link.href =
            url;


        link.download =
            "eve-data-table.csv";


        document.body.appendChild(
            link,
        );


        link.click();


        link.remove();


        URL.revokeObjectURL(
            url,
        );

    };


    /* ============================================================
       TOOLBAR ACTIONS
    ============================================================ */

    const toolbarActions = [

        {
            icon: Undo2,

            label: "Desfazer",

            disabled: true,
        },

        {
            icon: Redo2,

            label: "Refazer",

            disabled: true,
        },

        {
            icon: Columns3,

            label: "Colunas",

            active: initialVisibleColumnSignature !== JSON.stringify(visibleColumnKeys),
        },

        {
            icon: ListFilter,

            label: "Filtros",

            active: filtersOpen || Object.values(columnFilters).some(Boolean),

            onClick: () => setFiltersOpen((previous) => !previous),
        },

        {
            icon: PanelsTopLeft,

            label: "Agrupamento",

            dividerBefore: true,

            disabled: true,
        },

        {
            icon: Download,

            label: "Exportar",

            dividerBefore: true,

            onClick:
                handleExportCsv,

            disabled:
                filteredRows.length === 0,
        },

        {
            icon: Search,

            label: "Pesquisar",

            dividerBefore: true,

            onClick: () => {
                setSearchOpen(
                    previous => !previous,
                );
            },

            active: searchOpen || Boolean(searchTerm),

            disabled: false,
        },

    ];


    /* ============================================================
       LOADING
    ============================================================ */

    if (loading) {

        return (

            <div
                className="eve-data-table"
            >

                <EveTable>

                    <EveTableToolbar
                        title="Data Grid Premium"

                        actions={
                            toolbarActions
                        }

                        columns={
                            columns
                        }

                        visibleKeys={
                            visibleColumnKeys
                        }

                        onToggleColumn={
                            handleToggleColumn
                        }

                        onToggleAll={
                            handleToggleAllColumns
                        }

                        onResetColumns={
                            handleResetColumns
                        }
                    >
                        {searchOpen && (
                            <div className="eve-data-table-search">

                                <Search
                                    size={16}
                                    aria-hidden="true"
                                />

                                <input
                                    type="search"
                                    value={searchTerm}
                                    onChange={event => {
                                        setSearchTerm(event.target.value);
                                        resetPagination();
                                    }}
                                    placeholder="Pesquisar..."
                                    aria-label="Pesquisar registros"
                                    autoFocus
                                />

                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchTerm("");
                                            resetPagination();
                                        }}
                                        aria-label="Limpar pesquisa"
                                    >
                                        ×
                                    </button>
                                )}

                            </div>
                        )}
                    </EveTableToolbar>

                    <EmptyState

                        icon={
                            emptyIcon
                        }

                        title={
                            searchTerm
                                ? "Nenhum resultado encontrado"
                                : emptyTitle
                        }

                        description={
                            searchTerm
                                ? "Tente pesquisar por outro termo."
                                : emptyDescription
                        }

                        action={
                            searchTerm
                                ? undefined
                                : emptyAction
                        }

                    />

                </EveTable>

            </div>

        );

    }


    /* ============================================================
       TABELA
    ============================================================ */

    return (

        <div
            className="eve-data-table"
        >

            <EveTable>


                {/* ==================================================
                    TOOLBAR
                ================================================== */}

                <EveTableToolbar

                    title="Data Grid Premium"

                    actions={
                        toolbarActions
                    }

                    columns={
                        columns
                    }

                    visibleKeys={
                        visibleColumnKeys
                    }

                    onToggleColumn={
                        handleToggleColumn
                    }

                    onToggleAll={
                        handleToggleAllColumns
                    }

                    onResetColumns={
                        handleResetColumns
                    }

                >
                    {searchOpen && (

                        <div
                            className="eve-data-table-search"
                        >

                            <Search
                                size={16}
                                aria-hidden="true"
                            />

                            <input
                                type="search"
                                value={
                                    searchTerm
                                }
                                onChange={event => {
                                    setSearchTerm(event.target.value);
                                    resetPagination();
                                }}
                                placeholder="Pesquisar..."
                                aria-label="Pesquisar registros"
                                autoFocus
                            />

                            {searchTerm && (

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchTerm("");
                                        resetPagination();
                                    }}
                                    aria-label="Limpar pesquisa"
                                >
                                    ×
                                </button>

                            )}

                        </div>

                    )}

                </EveTableToolbar>

                {filtersOpen && (
                    <div className="eve-data-table-filters">
                        {filterableColumns.map((column) => {
                            const key = String(column.key);
                            const options = Array.from(new Set(sourceRows.map((row) => {
                                const value = (row as Record<string, unknown>)[key];
                                return value === null || value === undefined ? "" : String(value);
                            }).filter((value) => value !== ""))).sort((left, right) => left.localeCompare(right, "pt-BR"));

                            return (
                                <label className="eve-data-table-filter" key={key}>
                                    <span>{column.title}</span>
                                    <select
                                        value={columnFilters[key] ?? ""}
                                        onChange={(event) => handleColumnFilterChange(key, event.target.value)}
                                    >
                                        <option value="">Todos</option>
                                        {options.map((option) => (
                                            <option key={option} value={option}>{option}</option>
                                        ))}
                                    </select>
                                </label>
                            );
                        })}
                        <button type="button" onClick={handleClearTableFilters}>
                            Limpar filtros
                        </button>
                    </div>
                )}


                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="eve-data-table-scroll-region">
                <EveTableHeader>

                    <EveTableRow

                        hover={false}

                        columns={
                            gridTemplateColumns
                        }

                    >

                        {finalColumns.map((column) => {
                            const key = String(column.key);
                            const canSort = column.key !== "__actions" &&
                                column.sortable !== false &&
                                typeof column.title === "string" &&
                                filterableColumns.some((item) => String(item.key) === key);
                            const sortDirection = sortState?.key === key
                                ? sortState.direction
                                : undefined;
                            const isSorted = sortDirection !== undefined;

                            return (
                                <EveTableHead
                                    key={key}
                                    align={column.align}
                                    className={isSorted ? "eve-table-head-sorted" : ""}
                                >
                                    {canSort ? (
                                        <button
                                            type="button"
                                            className="eve-data-table-sort"
                                            onClick={() => handleSort(key)}
                                            aria-label={`Ordenar por ${column.title}`}
                                            aria-sort={sortDirection === "asc"
                                                ? "ascending"
                                                : sortDirection === "desc" ? "descending" : "none"}
                                        >
                                            <span>{column.title}</span>
                                            {isSorted
                                                ? sortDirection === "asc"
                                                    ? <ArrowUp size={14} aria-hidden="true" />
                                                    : <ArrowDown size={14} aria-hidden="true" />
                                                : <ArrowUpDown size={14} aria-hidden="true" />}
                                        </button>
                                    ) : column.title}
                                </EveTableHead>
                            );
                        })}

                    </EveTableRow>

                </EveTableHeader>


                {/* ==================================================
                    BODY
                ================================================== */}

                <EveTableBody>

                    {displayedRows.length === 0 ? (

                        <EmptyState

                            icon={
                                emptyIcon
                            }

                            title={
                                emptyTitle
                            }

                            description={
                                emptyDescription
                            }

                            action={
                                emptyAction
                            }

                        />

                    ) : (

                        displayedRows.map(
                            (
                                row,
                                index,
                            ) => {

                                const record =
                                    row as Record<
                                        string,
                                        unknown
                                    >;


                                const key =
                                    record[
                                        String(
                                            rowKey,
                                        )
                                    ] ??
                                    index;


                                return (

                                    <EveTableRow

                                        key={
                                            String(
                                                key,
                                            )
                                        }

                                        hover={
                                            hoverRows
                                        }

                                        columns={
                                            gridTemplateColumns
                                        }

                                    >

                                        {finalColumns.map(
                                            column => {

                                                const value =
                                                    record[
                                                        String(
                                                            column.key,
                                                        )
                                                    ];


                                                return (

                                                    <EveTableCell

                                                        key={
                                                            String(
                                                                column.key,
                                                            )
                                                        }

                                                        align={
                                                            column.align
                                                        }

                                                    >

                                                        {
                                                            column.key ===
                                                            "__actions"

                                                                ? actions?.(
                                                                    row,
                                                                    index,
                                                                )

                                                                : column.render

                                                                    ? column.render(
                                                                        row,
                                                                        index,
                                                                    )

                                                                    : (
                                                                        value as ReactNode
                                                                    )
                                                        }

                                                    </EveTableCell>

                                                );

                                            },
                                        )}

                                    </EveTableRow>

                                );

                            },
                        )

                    )}

                </EveTableBody>
                
                </div>

                {/* ==================================================
                    PAGINAÇÃO
                ================================================== */}

                {table && (

                    <TablePagination

                        table={displayedTable ?? table}

                    />

                )}

            </EveTable>

        </div>

    );

};


export default EveDataTable;
