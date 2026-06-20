function PageHeader({ storeName, tagLine }) {
  return (
    <header className="page-header">
      <h1>{storeName}</h1>
      <span>{tagLine}</span>
    </header>
  );
}

export default PageHeader;