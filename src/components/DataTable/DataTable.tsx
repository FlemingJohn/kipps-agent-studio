import type { ReactNode } from "react";
import "./DataTable.css";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  widthClass?: "narrow" | "medium" | "wide";
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  selectedKey?: string | null;
  onRowClick?: (row: T) => void;
  emptyMessage?: string;
  footerLeft?: ReactNode;
  footerRight?: ReactNode;
}

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  selectedKey = null,
  onRowClick,
  emptyMessage = "No items found.",
  footerLeft,
  footerRight,
}: DataTableProps<T>) {
  return (
    <div className="studio-table-card">
      <div className="studio-table-scroll">
        <table className="studio-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={[
                    column.align === "right" ? "studio-table-right" : "",
                    column.widthClass ? `studio-col-${column.widthClass}` : "",
                  ]
                    .filter((part) => part.length > 0)
                    .join(" ")}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="studio-table-empty">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const key = getRowKey(row);
                const isSelected = selectedKey === key;
                const rowClasses = [
                  "studio-table-row",
                  onRowClick ? "studio-table-row-clickable" : "",
                  isSelected ? "studio-table-row-selected" : "",
                ]
                  .filter((part) => part.length > 0)
                  .join(" ");

                return (
                  <tr
                    key={key}
                    className={rowClasses}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={
                          column.align === "right" ? "studio-table-right" : ""
                        }
                      >
                        {column.render(row)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {footerLeft || footerRight ? (
        <div className="studio-table-footer">
          <span>{footerLeft}</span>
          <span className="studio-table-footer-note">{footerRight}</span>
        </div>
      ) : null}
    </div>
  );
}
