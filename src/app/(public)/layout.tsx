import Footer from "@/components/modules/footer/footer";
import MainNav from "@/components/modules/navbars/MainNav";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header>
        <MainNav />
      </header>
      <main className="vh">{children}</main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
