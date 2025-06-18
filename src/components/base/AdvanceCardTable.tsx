import React from 'react';
import classNames from 'classnames';
import { useAdvanceTableContext } from 'providers/AdvanceTableProvider';
import { flexRender } from '@tanstack/react-table';

interface AdvanceCardTableProps {
  cardClassName?: string;
  containerClassName?: string;
  hasFooter?: boolean;
  tableProps?: React.HTMLAttributes<HTMLDivElement>;
}

const AdvanceCardTable = ({
  cardClassName,
  containerClassName,
  hasFooter = false,
  tableProps,
}: AdvanceCardTableProps) => {
  const table = useAdvanceTableContext();
  const { getRowModel, getFlatHeaders, getFooterGroups } = table;

  return (
    <div
      className={classNames("d-flex flex-wrap gap-3", containerClassName)}
      {...tableProps}
    >
      {/* Cards */}
      {getRowModel().rows.map(row => (
        <div
          key={row.id}
          className={classNames(
            'card shadow-sm',
            cardClassName || 'border rounded p-3',
            'flex-grow-1',
          )}
          style={{ minWidth: 250 }}
        >
          {/* Header + Cell pairs */}
          <div className="mb-3">
            {getFlatHeaders().map(header => {
              if (header.isPlaceholder) return null;

              // Find the visible cell for this row & header column
              const cell = row.getVisibleCells().find(c => c.column.id === header.column.id);

              return (
                <div
                  key={header.id}
                  className="d-flex justify-content-between mb-1"
                >
                  <small className="text-muted">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </small>
                  <div>
                    {cell
                      ? flexRender(cell.column.columnDef.cell, cell.getContext())
                      : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Optional footer */}
      {hasFooter && (
        <div className="w-100 mt-4">
          {getFooterGroups().map(footerGroup => (
            <div
              key={footerGroup.id}
              className="d-flex justify-content-between border-top pt-2"
            >
              {footerGroup.headers.map(header => {
                if (header.isPlaceholder) return null;

                return (
                  <div key={header.id} className="text-muted small">
                    {flexRender(header.column.columnDef.footer, header.getContext())}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdvanceCardTable;
