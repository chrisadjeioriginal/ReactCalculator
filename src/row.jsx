export function RowMaker({ children }) {
  return (
    <div
      style={{
        width: "348px",
        height: "90px",
        backgroundColor: "hsla(0, 1.00%, 40.40%, 0.43)",
        position: "relative",
        marginLeft: "50%",
        marginBottom: "23px",
        transform: "translateX(-50%)",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      {children}
    </div>
  );
}
