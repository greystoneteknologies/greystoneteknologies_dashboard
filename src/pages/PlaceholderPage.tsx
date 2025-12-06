import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface PlaceholderPageProps {
    title: string;
}

const PlaceholderPage = ({ title }: PlaceholderPageProps) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-[#1a2942] text-white p-4">
            <div className="glass-card p-8 rounded-xl border border-[#6499E9]/20 text-center max-w-md w-full">
                <h1 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#6499E9] to-[#9EDDFF]">
                    {title}
                </h1>
                <p className="text-slate-400 mb-8">
                    This feature is currently under development and will be available soon.
                </p>
                <Button
                    onClick={() => navigate("/")}
                    className="bg-gradient-to-r from-[#6499E9] to-[#9EDDFF] text-white hover:opacity-90"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Button>
            </div>
        </div>
    );
};

export default PlaceholderPage;
