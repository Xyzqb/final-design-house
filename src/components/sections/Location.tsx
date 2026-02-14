import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";

const Location: React.FC = () => {
    const [locations, setLocations] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const response = await api.get("/api/custom-pages/locations");
                if (response.data.success) {
                    setLocations(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching locations:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchLocations();
    }, []);

    if (isLoading) return null;
    if (locations.length === 0) return null;

    return (
        <div className="bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="flex flex-wrap gap-4">
                    {locations.map((loc: any, index: number) => (
                        <Link
                            key={index}
                            to={`/${loc.permalink}`}
                            className="group px-3 py-1.5 border border-gray-300 text-xs text-gray-700 hover:bg-[#DE802B] hover:text-white transition-all duration-300 font-medium shadow-md hover:shadow-lg"
                        >
                            <span className="relative">
                                {loc.location || loc.title}
                                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#001f3d] group-hover:w-full transition-all duration-300"></span>
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Location;