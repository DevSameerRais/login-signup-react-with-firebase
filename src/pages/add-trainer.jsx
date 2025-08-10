import AddTrainer from "../components/add-trainer";
import Layout from "../components/layout/layout";
import TrainerList from "../components/trainer-list";

const AddTrainerPage = () => {
  return (
    <Layout>
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Trainer Management</h1>
            <p className="text-gray-600">Add and manage trainer records</p>
          </div>
          <AddTrainer />
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <TrainerList />
      </div>
    </Layout>
  );
};

export default AddTrainerPage;
