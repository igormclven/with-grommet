"use client";

import { useMemo, useState } from "react";
import {
  Box,
  Button,
  Chart,
  DataChart,
  DataTable,
  Heading,
  Meter,
  Pagination,
  Paragraph,
  Select,
  Tag,
  Text,
  TextInput,
  WorldMap,
} from "grommet";
import { BarChart, MapLocation, PieChart, Refresh, Search, Table } from "grommet-icons";
import { useTheme } from "@/lib/theme-context";
import {
  PROJECTS,
  PROJECT_STATUSES,
  REGIONS,
  REGION_LOCATIONS,
  averageProgress,
  filterProjects,
  formatBudget,
  formatDate,
  sortProjects,
  totalBudget,
  uniqueTeams,
  type Project,
  type ProjectStatus,
  type ProjectSort,
  type Region,
} from "@/lib/data";

const PAGE_SIZE = 6;
const STATUS_FILTER_OPTIONS = ["Todos", ...PROJECT_STATUSES] as const;
type StatusFilter = (typeof STATUS_FILTER_OPTIONS)[number];
const REGION_FILTER_OPTIONS = ["Todas", ...REGIONS] as const;
type RegionFilter = (typeof REGION_FILTER_OPTIONS)[number];

const columns = [
  { property: "name", header: "Proyecto", primary: true, sortable: true },
  { property: "team", header: "Equipo", sortable: true },
  {
    property: "region",
    header: "Región",
    render: (datum: Project) => <Tag value={datum.region} size="small" />,
  },
  {
    property: "status",
    header: "Estado",
    render: (datum: Project) => <StatusTag status={datum.status} />,
  },
  {
    property: "progress",
    header: "Avance",
    sortable: true,
    render: (datum: Project) => (
      <Box direction="row" align="center" gap="xsmall" width={{ min: "130px" }}>
        <Box width="70px">
          <Meter
            values={[{ value: datum.progress, label: datum.name }]}
            a11yTitle={`${datum.name}: ${datum.progress}%`}
            thickness="small"
          />
        </Box>
        <Text size="xsmall">{datum.progress}%</Text>
      </Box>
    ),
  },
  {
    property: "budget",
    header: "Presupuesto",
    sortable: true,
    render: (datum: Project) => <Text size="small">{formatBudget(datum.budget)}</Text>,
  },
  {
    property: "updated",
    header: "Actualizado",
    sortable: true,
    render: (datum: Project) => <Text size="small">{formatDate(datum.updated)}</Text>,
  },
];

export function DataExplorer() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("Todos");
  const [region, setRegion] = useState<RegionFilter>("Todas");
  const [sort, setSort] = useState<ProjectSort>({ property: "name", direction: "asc" });
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const matching = filterProjects(PROJECTS, {
      query,
      status: status as ProjectStatus | "Todos",
      region: region as Region | "Todas",
    });
    return sortProjects(matching, sort);
  }, [query, region, sort, status]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visibleRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const regionChartData = useMemo(
    () =>
      REGIONS.map((regionName) => ({
        region: regionName,
        avance: averageProgress(filtered.filter((project) => project.region === regionName)),
      })),
    [filtered],
  );

  const statusCounts = useMemo(
    () =>
      PROJECT_STATUSES.map((statusName) => ({
        status: statusName,
        total: filtered.filter((project) => project.status === statusName).length,
      })),
    [filtered],
  );

  const hasActiveFilters = query.trim().length > 0 || status !== "Todos" || region !== "Todas";
  const activeCount = filtered.length;
  const totalCount = PROJECTS.length;

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }

  function changeStatus(nextStatus: string) {
    setStatus(nextStatus as StatusFilter);
    setPage(1);
  }

  function changeRegion(nextRegion: RegionFilter) {
    setRegion(nextRegion);
    setPage(1);
  }

  function clearFilters() {
    setQuery("");
    setStatus("Todos");
    setRegion("Todas");
    setSort({ property: "name", direction: "asc" });
    setPage(1);
  }

  function handleSort(nextSort: { property: string; direction: "asc" | "desc" }) {
    setSort({ property: nextSort.property as keyof Project, direction: nextSort.direction });
    setPage(1);
  }

  return (
    <div className="page-container">
      <Box className="page-header" gap="small">
        <Text className="eyebrow" color="brand">
          Datos y visualización
        </Text>
        <Heading level={1} margin="none">
          Explorador de proyectos
        </Heading>
        <Paragraph size="large" margin="none" fill>
          Una tabla de proyectos con búsqueda, filtros, orden y paginación, acompañada de gráficas y
          un mapa mundial interactivo. Todos los datos son locales y deterministas: no hay backend
          ni peticiones de red.
        </Paragraph>
      </Box>

      <Box
        background="background-front"
        border={{ color: "border", side: "all", size: "xsmall" }}
        round="large"
        pad="medium"
        gap="medium"
        elevation="small"
      >
        <Box gap="small">
          <Box direction="row" align="center" justify="between" gap="small" wrap>
            <Box direction="row" align="center" gap="small">
              <Search color="brand" aria-hidden="true" />
              <Heading level={2} margin="none" size="small">
                Filtros
              </Heading>
            </Box>
            <Button
              icon={<Refresh aria-hidden="true" />}
              label="Limpiar filtros"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              size="small"
            />
          </Box>

          <div className="auto-grid">
            <Box gap="xxsmall">
              <label className="field-label" htmlFor="data-search">
                Buscar proyecto o equipo
              </label>
              <TextInput
                id="data-search"
                icon={<Search aria-hidden="true" />}
                placeholder="Ej. Atlas o Data"
                value={query}
                onChange={(event) => changeQuery(event.target.value)}
              />
            </Box>

            <Box gap="xxsmall">
              <Text size="small" weight="bold">
                Estado
              </Text>
              <Select
                a11yTitle="Filtrar por estado"
                options={[...STATUS_FILTER_OPTIONS]}
                value={status}
                onChange={({ option }) => changeStatus(String(option))}
              />
            </Box>
          </div>

          <Box gap="xxsmall" data-testid="region-filters">
            <Text size="small" weight="bold">
              Región
            </Text>
            <Box direction="row" gap="xsmall" wrap>
              {REGION_FILTER_OPTIONS.map((regionOption) => (
                <Button
                  key={regionOption}
                  size="small"
                  label={regionOption}
                  primary={region === regionOption}
                  active={region === regionOption}
                  onClick={() => changeRegion(regionOption)}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      <div className="auto-grid section" data-testid="summary-cards">
        <SummaryCard
          label="Proyectos"
          value={`${activeCount} de ${totalCount}`}
          icon={<Table color="brand" aria-hidden="true" />}
        />
        <SummaryCard
          label="Avance medio"
          value={`${averageProgress(filtered)}%`}
          icon={<BarChart color="brand" aria-hidden="true" />}
        />
        <SummaryCard
          label="Presupuesto total"
          value={formatBudget(totalBudget(filtered))}
          icon={<PieChart color="brand" aria-hidden="true" />}
        />
        <SummaryCard
          label="Equipos implicados"
          value={String(uniqueTeams(filtered))}
          icon={<MapLocation color="brand" aria-hidden="true" />}
        />
      </div>

      <div className="section stack">
        <Box
          background="background-front"
          border={{ color: "border", side: "all", size: "xsmall" }}
          round="large"
          overflow="hidden"
          elevation="small"
        >
          <Box
            direction="row"
            align="center"
            justify="between"
            gap="small"
            wrap
            pad="medium"
            background="background-contrast"
          >
            <Box gap="xxsmall">
              <Heading level={2} margin="none" size="small">
                Proyectos
              </Heading>
              <Text size="small" data-testid="result-count">
                {activeCount} {activeCount === 1 ? "resultado" : "resultados"}
                {hasActiveFilters ? " con los filtros activos" : " en total"}
              </Text>
            </Box>
            <Text size="xsmall">
              Página {safePage} de {pageCount}
            </Text>
          </Box>

          {activeCount === 0 ? (
            <Box align="center" pad="xlarge" gap="small" data-testid="empty-state">
              <Heading level={3} margin="none">
                Sin resultados
              </Heading>
              <Paragraph margin="none" textAlign="center">
                Ningún proyecto coincide con la búsqueda y los filtros actuales.
              </Paragraph>
              <Button label="Limpiar filtros" onClick={clearFilters} primary />
            </Box>
          ) : (
            <>
              <div className="scroll-x">
                <DataTable
                  a11yTitle="Tabla de proyectos"
                  columns={columns}
                  data={visibleRows}
                  primaryKey="id"
                  sort={sort}
                  onSort={handleSort}
                  sortable
                />
              </div>
              <Box pad={{ horizontal: "medium", vertical: "small" }}>
                <Pagination
                  a11yTitle="Paginación de proyectos"
                  numberItems={activeCount}
                  page={safePage}
                  step={PAGE_SIZE}
                  onChange={({ page: nextPage }) => setPage(Number(nextPage))}
                />
              </Box>
            </>
          )}
        </Box>
      </div>

      <div className="section auto-grid auto-grid--wide">
        <Box
          background="background-front"
          border={{ color: "border", side: "all", size: "xsmall" }}
          round="large"
          pad="medium"
          gap="medium"
          elevation="small"
        >
          <Box gap="xxsmall">
            <Heading level={2} margin="none" size="small">
              Avance medio por región
            </Heading>
            <Paragraph margin="none" size="small">
              DataChart calcula la escala y dibuja barras con los datos filtrados.
            </Paragraph>
          </Box>
          <DataChart
            a11yTitle="Avance medio por región"
            data={regionChartData}
            series={[
              { property: "region", label: "Región" },
              { property: "avance", label: "Avance medio", suffix: "%" },
            ]}
            chart={{ type: "bar", property: "avance", color: "brand" }}
            axis={{ x: { property: "region" }, y: { property: "avance" } }}
            guide={{ y: true }}
            detail
            size={{ height: "small", width: "fill" }}
          />
          <Box direction="row" gap="xsmall" wrap>
            {regionChartData.map((item) => (
              <Tag key={item.region} size="small" value={`${item.region}: ${item.avance}%`} />
            ))}
          </Box>
        </Box>

        <Box
          background="background-front"
          border={{ color: "border", side: "all", size: "xsmall" }}
          round="large"
          pad="medium"
          gap="medium"
          elevation="small"
        >
          <Box gap="xxsmall">
            <Heading level={2} margin="none" size="small">
              Distribución por estado
            </Heading>
            <Paragraph margin="none" size="small">
              Un Chart de barras compacto con el número de proyectos en cada estado.
            </Paragraph>
          </Box>
          <Chart
            a11yTitle="Proyectos por estado"
            type="bar"
            values={statusCounts.map((item) => item.total)}
            color="brand"
            size={{ height: "small", width: "fill" }}
            round
          />
          <Box direction="row" gap="small" wrap>
            {statusCounts.map((item) => (
              <Text key={item.status} size="small">
                <strong>{item.status}:</strong> {item.total}
              </Text>
            ))}
          </Box>
        </Box>

        <Box
          background="background-front"
          border={{ color: "border", side: "all", size: "xsmall" }}
          round="large"
          pad="medium"
          gap="medium"
          elevation="small"
        >
          <Box gap="xxsmall">
            <Heading level={2} margin="none" size="small">
              Cobertura por región
            </Heading>
            <Paragraph margin="none" size="small">
              Pulsa un marcador del WorldMap o los botones de región para filtrar la tabla.
            </Paragraph>
          </Box>
          <Box data-testid="world-map" align="center">
            <WorldMap
              a11yTitle="Cobertura por región"
              places={REGIONS.map((regionName) => ({
                name: regionName,
                location: REGION_LOCATIONS[regionName],
                color: region === "Todas" || region === regionName ? "brand" : "graph-1",
                onClick: () => changeRegion(regionName),
              }))}
              hoverColor="brand"
            />
          </Box>
          <Text size="small">
            Región seleccionada: <strong>{region === "Todas" ? "Todas" : region}</strong>
          </Text>
        </Box>
      </div>
    </div>
  );
}

function StatusTag({ status }: { status: ProjectStatus }) {
  const { resolvedMode } = useTheme();
  const background =
    status === "Activo" ? "brand" : status === "Completado" ? "status-ok" : "status-warning";
  const color = status === "Activo" && resolvedMode === "light" ? "white" : "black";

  return <Tag value={status} size="small" background={background} color={color} />;
}

function SummaryCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <Box
      background="background-front"
      border={{ color: "border", side: "all", size: "xsmall" }}
      round="large"
      pad="medium"
      gap="xsmall"
      elevation="small"
    >
      <Box direction="row" align="center" justify="between" gap="small">
        <Text size="small">{label}</Text>
        {icon}
      </Box>
      <Text size="xlarge" weight="bold">
        {value}
      </Text>
    </Box>
  );
}
