export function Legacy({ rows }) {
  return (
    <table className="bg-[#fafafa] p-[13px]">
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td>{r.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
