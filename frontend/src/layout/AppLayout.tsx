export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen flex bg-slate-100">
      {children}
    </div>
  );
};
