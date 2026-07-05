export default function PageContainer({ children }) {
  return (
    <div
      className="smooth-scroll page-enter h-full overflow-y-auto pb-24"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        background: 'var(--color-void)',
      }}
    >
      {children}
    </div>
  );
}
