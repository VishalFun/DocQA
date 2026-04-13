"use client";
import { isAuthenticated } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


const Child = () => {
    const router = useRouter();

    useEffect(() => {
        const checkAuth = () => {
            const auth = isAuthenticated();
            if (!auth) {
                router.push("/login");
            } else {
                router.push("/chat");
            }
        };
        checkAuth();
    }, [router]);

    return null; // or a loading spinner
};

export default Child;