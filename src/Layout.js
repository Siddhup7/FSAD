import './theme.css';

function Layout({ children, fullWidth = false }) {
	if (fullWidth) {
		return (
			<div
				style={{
					minHeight: "100vh",
					background: "var(--bg-primary)",
					boxSizing: "border-box"
				}}
			>
				{children}
			</div>
		);
	}

	return (
		<div
			style={{
				minHeight: "100vh",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				backgroundColor: "var(--bg-primary)",
				padding: "20px",
				boxSizing: "border-box"
			}}
		>
			<div
				style={{
					width: "100%",
					maxWidth: "980px",
					maxHeight: "calc(100vh - 40px)",
					overflowY: "auto",
					backgroundColor: "var(--bg-card)",
					borderRadius: "var(--radius-lg)",
					boxShadow: "var(--shadow-sm)",
					border: "1px solid var(--border-color)",
					padding: "30px",
					boxSizing: "border-box",
					fontFamily: "'Segoe UI', sans-serif",
					color: "var(--text-primary)"
				}}
			>
				{children}
			</div>
		</div>
	);
}

export default Layout;
