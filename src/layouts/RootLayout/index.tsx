export const RootLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <div>
      <header>header</header>
      <div>
        <main>{children}</main>
        <footer>footer</footer>
      </div>
    </div>
  );
};
