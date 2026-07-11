import api from "../utils/api";
import { useContext, useEffect, useState, type ReactNode } from "react";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext";
import Loading from "./Loading";

const profileUrl = `${BACKEND_URL}/profile`;

interface UserProtectWrapperProps {
    children: ReactNode;
}

function UserProtectWrapper({ children }: UserProtectWrapperProps) {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const { setUser } = useContext(UserDataContext);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/signin");
            return;
        }



        const fetchProfile = async () => {
            try {
                const res = await api.get(profileUrl, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                
                setUser(res.data);
            } catch (err: any) {
                console.error("Auth error:", err);

                    localStorage.removeItem("token");
                    navigate("/signin");
                
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
        

    }, [navigate, setUser]); 

    if (loading) return <Loading />;

    return <>{children}</>;
}

export default UserProtectWrapper;
