import React from "react";
import { cn } from "@/lib/utils";

/*
columns = [
  {
    header: "Name",
    accessorKey: "name",
    cell?: ({ row }) => JSX
  }
]

data = [{...}, {...}]

rowSelection = { 0: true, 2: true }
onRowSelectionChange = setRowSelection
*/

const DataTable = ({
  columns = [],
  data = [],
  rowSelection = {},
  onRowSelectionChange,
}) => {
  const toggleRow = (index) => {
    if (!onRowSelectionChange) return;
    onRowSelectionChange({
      ...rowSelection,
      [index]: !rowSelection[index],
    });
  };

  const toggleAll = () => {
    if (!onRowSelectionChange) return;
    if (Object.keys(rowSelection).length === data.length) {
      onRowSelectionChange({});
    } else {
      const all = {};
      data.forEach((_, i) => (all[i] = true));
      onRowSelectionChange(all);
    }
  };

  return (
    <div className="w-full overflow-x-auto border rounded-lg">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            {onRowSelectionChange && (
              <th className="p-3 w-10 text-center">
                <input
                  type="checkbox"
                  onChange={toggleAll}
                  checked={
                    data.length > 0 &&
                    Object.keys(rowSelection).length === data.length
                  }
                />
              </th>
            )}
            {columns.map((col, idx) => (
              <th
                key={idx}
                className="p-3 text-left font-semibold text-muted-foreground"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + 1}
                className="p-6 text-center text-muted-foreground"
              >
                No data found
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={cn(
                  "border-t hover:bg-muted/50",
                  rowSelection[rowIndex] && "bg-muted"
                )}
              >
                {onRowSelectionChange && (
                  <td className="p-3 text-center">
                    <input
                      type="checkbox"
                      checked={!!rowSelection[rowIndex]}
                      onChange={() => toggleRow(rowIndex)}
                    />
                  </td>
                )}

                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="p-3">
                    {col.cell
                      ? col.cell({ row: { original: row } })
                      : col.accessorKey
                      ? row[col.accessorKey]
                      : "-"}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
