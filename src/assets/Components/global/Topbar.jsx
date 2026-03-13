import { FaBars, FaBell, FaSearch, FaIndent, FaOutdent } from "react-icons/fa";

const Topbar = ({ onToggle, isCollapsed }) => {
    return (
        <div
            style={{
                height: "65px",
                backgroundColor: "rgba(11, 14, 20, 0.8)", 
                backdropFilter: "blur(10px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 24px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                position: "sticky",
                top: 0,
                zIndex: 100,
            }}
        >
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                {/* The Primary Toggle */}
                <div 
                    onClick={onToggle}
                    style={{ 
                        cursor: "pointer", 
                        color: "#00f2fe", 
                        display: "flex", 
                        alignItems: "center",
                        transition: "transform 0.3s ease"
                    }}
                >
                    {/* Switch icons based on state for better UX */}
                    {isCollapsed ? <FaOutdent size={20} /> : <FaIndent size={20} />}
                </div>
                
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    background: "rgba(255,255,255,0.05)",
                    padding: "6px 15px",
                    borderRadius: "20px",
                    border: "1px solid rgba(255,255,255,0.1)"
                }}>
                    <FaSearch size={14} color="#4a5568" />
                    <input 
                        placeholder="Search system..." 
                        style={{
                            background: "transparent",
                            border: "none",
                            color: "#fff",
                            marginLeft: "10px",
                            outline: "none",
                            fontSize: "0.85rem"
                        }}
                    />
                </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <div style={{ position: "relative", cursor: "pointer" }}>
                    <FaBell color="#a0aec0" size={18} />
                    <span style={{
                        position: "absolute",
                        top: -2,
                        right: -2,
                        width: "8px",
                        height: "8px",
                        background: "#00f2fe",
                        borderRadius: "50%",
                        boxShadow: "0 0 10px #00f2fe"
                    }}></span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}>
                    <div style={{ textAlign: "right", lineHeight: "1" }}>
                        <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#fff" }}>Admin User</div>
                        <div style={{ fontSize: "0.7rem", color: "#00f2fe" }}>Online</div>
                    </div>
                    <div
                        style={{
                            width: 38,
                            height: 38,
                            borderRadius: "10px",
                            background: "linear-gradient(135deg, #00f2fe, #4facfe)",
                            color: "#0b0e14",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "bold",
                            boxShadow: "0 4px 15px rgba(0, 242, 254, 0.3)"
                        }}
                    >
                        A
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Topbar;