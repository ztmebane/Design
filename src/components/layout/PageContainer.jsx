export default function PageContainer({ children }) {
  return (
    <div
      className="smooth-scroll h-full overflow-y-auto bg-bg-primary pb-24"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      {children}
    </div>
  );
}
