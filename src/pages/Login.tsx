import AuthHeader from "../components.tsx/Auth/Header"

export default function Login(){
    return (
        <div className="min-h-screen bg-[#f9fafb] flex flex-col justify-between items-center py-60 font-sans text-[#1f2937]">
            
                <div className="w-full max-w-md fkex flex-col items-center text-center">
                    <AuthHeader />
                </div>
            
        </div>
    )
}