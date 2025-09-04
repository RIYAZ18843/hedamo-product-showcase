function DetailCard({ title, content }) {
  if (!content) return null;

  let displayContent;

  if (Array.isArray(content)) {
    displayContent = (
      <ul className="list-disc pl-5 space-y-1 text-gray-700">
        {content.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  } else if (typeof content === "object") {
    displayContent = (
      <ul className="list-disc pl-5 space-y-1 text-gray-700">
        {Object.entries(content).map(([key, value]) => (
          <li key={key}>
            <strong>{key}:</strong> {value}
          </li>
        ))}
      </ul>
    );
  } else {
    displayContent = <p className="text-gray-700">{content}</p>;
  }

  return (
    <div className="mb-4 p-4 border rounded-lg bg-gray-50 shadow-sm">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {displayContent}
    </div>
  );
}

export default DetailCard;
