import { companyData, projectData } from "../company";
import Card, { Icon } from "../utils/Card";

const LatestProjectsTable: React.FC = () => (
  <Card className="col-span-1 lg:col-span-3 overflow-x-auto">
    <h3 className="text-xl font-semibold mb-4">Latest Projects</h3>
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Company</th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Author</th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
          <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {projectData.map((project, index) => (
          <tr key={index}>
            <td className="px-4 py-4 whitespace-nowrap">
              <div className="flex items-center">
                <div className={`p-1 rounded-full mr-3 text-indigo-600 bg-indigo-100`}>
                  <Icon name={project.icon} className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">{project.name}</div>
                  <div className="text-xs text-gray-500">{project.designation}</div>
                </div>
              </div>
            </td>
            <td className="px-4 py-4 whitespace-nowrap hidden sm:table-cell">
              <div className="text-sm text-gray-900">{companyData[index].name}</div>
              <div className="text-xs text-gray-500">{companyData[index].designation}</div>
            </td>
            <td className="px-4 py-4 whitespace-nowrap hidden md:table-cell">
              <div className="text-sm text-gray-900">{companyData[index].author}</div>
              <div className="text-xs text-gray-500">HTML, JS, React</div>
            </td>
            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${companyData[index].statusColor}`}>
                {companyData[index].status}
              </span>
            </td>
            <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
              <button className="text-indigo-600 hover:text-indigo-900 text-xs font-semibold uppercase p-2 rounded-lg hover:bg-indigo-50">View</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Card>
);
export default LatestProjectsTable;