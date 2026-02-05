import { useState } from "react";

const DataTable = ({ columns, data, onSort, sortColumn, sortDirection }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [expand, setExpand] = useState(false);
  const [pageSize, setPageSize] = useState(5);

  const handleSort = (column) => {
    if (onSort) {
      onSort(column);
    }
  };

  const handleExpand = () => {
    if (expand) {
      setPageSize(5);
      setExpand(false);
    } else {
      setPageSize(data.length);
      setExpand(true);
    }
  };
  console.log(data);
  

  const renderSortIcon = (column) => {
    if (column !== sortColumn) return null;
    return sortDirection === "asc" ? "↑" : "↓";
  };

  const paginatedData = data.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="bg-white rounded-lg shadow-sm mt-6 w-full max-w-full">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b">
              {columns.map((column, index) => (
                <th
                  key={index++}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort(column.accessor)}
                >
                  <div className="flex items-center">
                    {column.header}
                    <span className="ml-2">
                      {renderSortIcon(column.accessor)}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map((row, rowIndex) => (
              <tr
                key={rowIndex++}
                className={rowIndex % 2 === 0 ? "bg-gray-50" : "bg-white"}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                  >
                    {/* {console.log(row, column)} */}
                    {row[column.accessor] == "TVC"
                      ? "Calling"
                      : row[column.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          {data.length > 5 ? (
            <tfoot>
              <tr>
                <td colSpan={columns.length}>
                  <button
                    type="button"
                    className="w-full text-center p-1 text-sm font-semibold text-gray-500 border-t-gray-200 border-t-2"
                    onClick={handleExpand}
                  >
                    {expand ? (
                      <span>&#9651; CLICK TO COLLAPSE</span>
                    ) : (
                      <span>&#9661; CLICK TO EXPAND</span>
                    )}
                  </button>
                </td>
              </tr>
            </tfoot>
          ) : (
            ""
          )}
        </table>
      </div>
    </div>
  );
};

export default DataTable;
