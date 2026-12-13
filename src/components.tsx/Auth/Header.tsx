import LogoComponent from "../../assets/full-logo"

export default function AuthHeader() {
    return (
        <>
            <div>
                <LogoComponent />
            </div>
            <div className="text-6xl font-extrabold tracking-tight leading-none select-none text-[#239563]">
                LazyCircle
            </div>
        </>
    )
}