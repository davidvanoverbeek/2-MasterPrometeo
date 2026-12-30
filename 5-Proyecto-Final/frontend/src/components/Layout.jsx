const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-primary px-4 py-6 font-sans text-secondary sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </div>
  );
};

export default Layout;
