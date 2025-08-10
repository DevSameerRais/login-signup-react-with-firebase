import AddStudent from "../components/add-student";
import StudentList from "../components/student-list";
import Layout from "../components/layout/layout";

export default function AddStudentComp() {
  return (
    <>
      <Layout>
        <div className="mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Student Management</h1>
              <p className="text-gray-600">Add and manage student records</p>
            </div>
            <AddStudent />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-lg border border-gray-200">
          <StudentList />
        </div>
      </Layout>
    </>
  );
}
