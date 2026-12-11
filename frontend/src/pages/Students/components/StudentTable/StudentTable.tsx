import "./StudentTable.css";
import EveDataTable, { type EveDataTableColumn } from "../../../../components/UI/DataTable";
import type { Student } from "../../data/students";
import type { TableState } from "../../../../components/UI/TablePagination";

interface StudentTableProps {
  students: Student[];
  allStudents: Student[];
  table: TableState<Student>;
}

const StudentTable = ({ students, allStudents, table }: StudentTableProps) => {
  const columns: EveDataTableColumn<Student>[] = [
    {
      key: "name",
      title: "Aluno",
      width: "minmax(180px, 1.5fr)",
      render: (student) => (
        <div className="student-table-student">
          <div className="student-table-student-info">
            <strong>{student.name}</strong>
            <span>Matrícula #{student.id}</span>
          </div>
        </div>
      ),
    },
    {
      key: "course",
      title: "Curso",
      width: "minmax(140px, 1.2fr)",
    },
    {
      key: "classroom",
      title: "Turma",
      width: "100px",
      align: "center",
    },
    {
      key: "attendance",
      title: "Frequência",
      width: "110px",
      align: "center",
      render: (student) => <strong>{student.attendance}%</strong>,
    },
    {
      key: "average",
      title: "Média",
      width: "85px",
      align: "center",
      render: (student) => <strong>{student.average.toFixed(1)}</strong>,
    },
    {
      key: "status",
      title: "Status",
      width: "130px",
      align: "center",
    },
  ];

  return (
    <div className="students-table-container">
      <EveDataTable<Student>
        columns={columns}
        rows={students}
        allRows={allStudents}
        table={table}
        rowKey="id"
        hoverRows
        emptyTitle="Nenhum aluno encontrado"
        emptyDescription="Não existem alunos para os filtros selecionados."
      />
    </div>
  );
};

export default StudentTable;
