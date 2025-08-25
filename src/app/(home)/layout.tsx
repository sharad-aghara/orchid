import { HomeLayout } from "@/modules/home/ui/layoutes/home-layout";

interface LayoutProps {
    children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <HomeLayout>
            {children}
        </HomeLayout>
    );
};

export default Layout;