export const RootLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <div>
      <header></header>
      <div>
        <main>{children}</main>
        <footer></footer>
      </div>
    </div>
  );
};
