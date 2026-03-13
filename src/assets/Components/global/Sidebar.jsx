import { useState } from "react";
import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import { FaHome, FaBox, FaRocket } from "react-icons/fa";
import { MdCategory, MdOutlineSettings } from "react-icons/md";
import { IoMdAdd } from "react-icons/io";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import Topbar from "./Topbar";

const Sidebar1 = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const colors = {
        bg: "#0b0e14",
        glass: "rgba(255, 255, 255, 0.03)",
        accent: "#00f2fe",
        text: "#a0aec0",
        activeText: "#ffffff",
        hoverBg: "rgba(0, 242, 254, 0.1)",
    };

    return (
        <div style={{ display: "flex", height: "100vh", backgroundColor: colors.bg, color: "#fff" }}>
            <Sidebar
                collapsed={collapsed}
                width="260px"
                transitionDuration={600}
                backgroundColor={colors.bg}
                rootStyles={{
                    borderRight: `1px solid rgba(255,255,255,0.05)`,
                }}
            >
                {/* Logo Area */}
                <div style={{
                    padding: "30px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    borderBottom: `1px solid ${colors.glass}`
                }}>
                    <div style={{
                        background: `linear-gradient(135deg, ${colors.accent}, #4facfe)`,
                        width: "35px", height: "35px", borderRadius: "8px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: `0 0 15px ${colors.accent}66`,
                        flexShrink: 0 
                    }}>
                        <FaRocket color="#000" size={18} />
                    </div>
                    {!collapsed && (
                        <span style={{ fontWeight: 800, fontSize: "1.2rem", letterSpacing: "1px" }}>
                            Emily<span style={{ color: colors.accent }}>Johnson</span><br/>
                            <span style={{ fontWeight: 400, fontSize: "0.95rem", letterSpacing: "1px" }}>Admin</span>
                        </span>
                    )}
                </div>

                <Menu
                    menuItemStyles={{
                        button: ({ active }) => ({
                            color: active ? colors.activeText : colors.text,
                            backgroundColor: active ? colors.hoverBg : "transparent",
                            transition: "all 0.3s ease",
                            fontSize: "0.95rem",
                            paddingLeft: "25px",
                            "&:hover": {
                                backgroundColor: colors.hoverBg,
                                color: colors.accent,
                                boxShadow: `inset 4px 0px 0px ${colors.accent}`,
                            },
                        }),
                        label: ({ active }) => ({
                            fontWeight: active ? "600" : "400",
                            textShadow: active ? `0 0 10px ${colors.accent}` : "none",
                        }),
                    }}
                >
                    <div style={{ padding: "20px 0 10px 25px", fontSize: "0.7rem", color: "#4a5568", fontWeight: 700, letterSpacing: "2px" }}>
                        {!collapsed && "NAVIGATION"}
                    </div>

                    <MenuItem icon={<FaHome />} component={<NavLink to="/DashBoard" />} active={location.pathname === "/DashBoard"}>
                        Dashboard
                    </MenuItem>

                    <SubMenu label="Category" icon={<MdCategory />}>
                        <MenuItem icon={<MdCategory />} component={<NavLink to="/category" />} active={location.pathname === "/category"}>
                            List View
                        </MenuItem>
                        <MenuItem icon={<IoMdAdd />} component={<NavLink to="/addCategory" />} active={location.pathname === "/addCategory"}>
                            Add New
                        </MenuItem>
                    </SubMenu>

                    <SubMenu label="Product" icon={<FaBox />}>
                        <MenuItem icon={<FaBox />} component={<NavLink to="/products"/>} active={location.pathname === "/products"}>Inventory</MenuItem>
                        <MenuItem icon={<IoMdAdd />} component={<NavLink to="/addproducts"/>} active={location.pathname ==="/addproducts"}>Create Product</MenuItem>
                    </SubMenu>

                    <MenuItem icon={<MdOutlineSettings />}>Settings</MenuItem>
                </Menu>
            </Sidebar>

            {/* Content Area */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                {/* Single Toggle control passed here */}
                <Topbar onToggle={() => setCollapsed(!collapsed)} isCollapsed={collapsed} />
                <main style={{
                    flex: 1,
                    overflowY: "auto",
                    padding: "40px",
                    background: "radial-gradient(circle at top left, #1a1f2e, #0b0e14)",
                }}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Sidebar1;