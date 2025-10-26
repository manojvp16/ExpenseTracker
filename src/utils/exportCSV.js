export default function exportCSV(transactions, filename) {
  const headers = ["Date", "Category", "Description", "Amount", "Type"];
  const csvRows = transactions.map((t) => {
    const getDate = (date) => {
      if (date?.toDate && typeof date.toDate === "function") {
        return date.toDate().toISOString().split("T")[0];
      }
      return new Date(date).toISOString().split("T")[0];
    };
    return [
      getDate(t.date),
      `"${t.category || ""}"`,
      `"${t.description || ""}"`,
      t.amount || 0,
      t.type || "",
    ].join(",");
  });
  const csv = [headers.join(","), ...csvRows].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
