import { useState } from 'react';
import Input from '../form/Input';
import DropdownMenu from '../form/DropdownMenu';

export default function DataTable({
  columns = [],
  data = [],
  loading = false,
  searchPlaceholder = "Buscar...",
  searchParam = "",
  searchOptions = [],
  rowActions,
  actionsLabel = "Ações",
  onRowClick,
  emptyMessage = "Nenhum registro encontrado.",
  pageSize = 10,
  pagination: serverPagination = null,
  onPageChange,
  width = '100%',
  className = ''
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSearchParam, setSelectedSearchParam] = useState(searchParam);
  const [localPage, setLocalPage] = useState(1);

  const filteredData = data.filter((item) => {
    if (!searchTerm || !selectedSearchParam) return true;
    const value = item[selectedSearchParam];
    if (!value) return false;
    return String(value).toLowerCase().includes(searchTerm.toLowerCase());
  });

  const localTotalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const currentPage = serverPagination?.currentPage ?? Math.min(localPage, localTotalPages);
  const totalPages = Math.max(1, serverPagination?.totalPages ?? localTotalPages);
  const totalRecords = serverPagination?.totalRecords ?? filteredData.length;
  const currentPageSize = serverPagination?.perPage ?? pageSize;
  const pageData = serverPagination
    ? filteredData
    : filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const showPagination = serverPagination
    ? totalRecords > currentPageSize
    : filteredData.length > pageSize;
  const hasPreviousPage = serverPagination
    ? serverPagination.hasPrevPage
    : currentPage > 1;
  const hasNextPage = serverPagination
    ? serverPagination.hasNextPage
    : currentPage < totalPages;

  const totalColumns = columns.length + (rowActions ? 1 : 0);

  const changePage = (page) => {
    if (serverPagination) {
      onPageChange?.(page);
      return;
    }

    setLocalPage(page);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setLocalPage(1);
    if (serverPagination) onPageChange?.(1);
  };

  const handleSearchParamChange = (event) => {
    setSelectedSearchParam(event.target.value);
    setLocalPage(1);
    if (serverPagination) onPageChange?.(1);
  };

  return (
    <div
      className={`bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col ${rowActions ? 'overflow-visible' : 'overflow-hidden'} ${className}`}
      style={{ width, maxWidth: '100%' }}
    >
      {(searchParam || searchOptions.length > 0) && (
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 rounded-t-xl flex items-center justify-between gap-4">
          <div className="flex w-full max-w-xl items-center gap-3">
            {searchOptions.length > 0 && (
              <select
                value={selectedSearchParam}
                onChange={handleSearchParamChange}
                aria-label="Campo para filtrar"
                className="w-40 shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {searchOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            )}
            <div className="min-w-0 flex-1">
              <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>
        </div>
      )}

      <div className={rowActions ? 'overflow-x-auto overflow-y-visible' : 'overflow-x-auto'}>
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold text-xs uppercase tracking-wider">
              {columns.map((col, index) => (
                <th
                  key={col.key || index}
                  className={`px-6 py-3.5 ${col.className || ''}`}
                >
                  {col.label}
                </th>
              ))}
              {rowActions && (
                <th className="px-6 py-3.5 text-right">
                  {actionsLabel}
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {loading ? (
              <tr>
                <td colSpan={totalColumns} className="px-6 py-10 text-center text-slate-400">
                  <div className="flex items-center justify-center gap-2">
                    <span className="animate-spin text-lg">⏳</span>
                    <span>Carregando dados...</span>
                  </div>
                </td>
              </tr>
            ) : pageData.length === 0 ? (
              <tr>
                <td colSpan={totalColumns} className="px-6 py-10 text-center text-slate-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageData.map((row, rowIndex) => {
                const items = rowActions
                  ? (typeof rowActions === 'function' ? rowActions(row) : rowActions).filter(Boolean)
                  : [];

                return (
                  <tr
                    key={row.id || rowIndex}
                    onClick={() => onRowClick && onRowClick(row)}
                    className={`transition-colors ${
                      onRowClick ? 'cursor-pointer hover:bg-slate-50' : 'hover:bg-slate-50/50'
                    }`}
                  >
                    {columns.map((col, colIndex) => (
                      <td
                        key={col.key || colIndex}
                        className={`px-6 py-4 whitespace-nowrap ${col.className || ''}`}
                      >
                        {col.render ? col.render(row) : row[col.key]}
                      </td>
                    ))}
                    {rowActions && (
                      <td
                        className="px-6 py-4 whitespace-nowrap text-right"
                        onClick={(event) => event.stopPropagation()}
                      >
                        {items.length > 0 && (
                          <DropdownMenu
                            label={actionsLabel}
                            ariaLabel={`${actionsLabel} para ${row.nome || row.id || 'registro'}`}
                            items={items}
                            variant="outline"
                          />
                        )}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {showPagination && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 rounded-b-xl px-4 py-3">
          <p className="text-sm text-slate-500">
            {serverPagination
              ? `Exibindo ${pageData.length} de ${totalRecords} registros`
              : `Exibindo ${(currentPage - 1) * pageSize + 1}-${Math.min(currentPage * pageSize, totalRecords)} de ${totalRecords} registros`}
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => changePage(currentPage - 1)}
              disabled={!hasPreviousPage || loading}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Anterior
            </button>
            <span className="text-sm text-slate-600">
              Página {currentPage} de {totalPages}
            </span>
            <button
              type="button"
              onClick={() => changePage(currentPage + 1)}
              disabled={!hasNextPage || loading}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Próxima
            </button>
          </div>
        </div>
      )}
    </div>
  );
}