import "./VenkateshBharath.css";

function VenkateshBharath() {
  const referenceUrl = `${import.meta.env.BASE_URL}venkatesh-bharath-reference.html`;

  return (
    <main className="vb-reference-page">
      <iframe
        className="vb-reference-frame"
        src={referenceUrl}
        title="Venkatesh Bharath portfolio"
      />
    </main>
  );
}

export default VenkateshBharath;
