'use client';
import Navbar from "../../components/navbar";
import Container from "@mui/material/Container";

export default function AppLayout({ children }) {
    return (<>
    <Navbar />
        <Container maxWidth="md">
            {children}
        </Container>
    </>
    );
}