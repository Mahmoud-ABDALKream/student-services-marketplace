function PageTitle({ title, text }) {
  return (
    <div className="page-title">
      <div className="container">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}

export default PageTitle;
