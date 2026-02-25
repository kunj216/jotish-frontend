import { useEffect, useState } from "react";
import { fetchTableData } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function List() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetchTableData();

        const rawData = res.TABLE_DATA?.data || [];

        const formattedData = rawData.map((item) => ({
          name: item[0],
          position: item[1],
          city: item[2],
          officeCode: item[3],
          joiningDate: item[4],
          salary: item[5],
        }));

        setData(formattedData);
      } catch (error) {
        alert("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  const filteredData = data.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading data...
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-700">Employee List</h2>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/graph", { state: data })}
              className="border-2 border-gray-700 bg-[#face2e] text-gray-700 px-4 py-2 rounded-lg hover:bg-[#e69b00] hover:text-white transition"
            >
              View Bar Graph
            </button>

            <button
              onClick={() => navigate("/map", { state: data })}
              className="border-2 border-gray-700 bg-[#face2e] text-gray-700 px-4 py-2 rounded-lg hover:bg-[#e69b00] hover:text-white transition"
            >
              View Map
            </button>
            <button
              onClick={() => {
                localStorage.removeItem("isAuth");
                navigate("/");
              }}
              className="border-2 border-[#800000] bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>

        <input
          type="text"
          placeholder="Search by name..."
          className="mb-4 w-full p-2 border rounded-lg"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="overflow-x-auto rounded-lg">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#F7D046] text-gray-700">
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Position</th>
                <th className="p-3 text-left">City</th>
                <th className="p-3 text-left">Salary</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-100 cursor-pointer transition"
                  onClick={() => navigate("/details", { state: item })}
                >
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.position}</td>
                  <td className="p-3">{item.city}</td>
                  <td className="p-3">{item.salary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
