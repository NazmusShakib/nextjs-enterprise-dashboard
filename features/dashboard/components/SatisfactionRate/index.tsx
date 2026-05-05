import { Card, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import AnimatedCircularProgress from "components/AnimatedCircularProgress";
import VuiBox from "components/VuiBox";
import VuiTypography from "components/VuiTypography";
import { IoHappy } from "react-icons/io5";

const SatisfactionRate = () => {
	const theme = useTheme();
	const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
	const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
	const isLargeScreen = useMediaQuery(theme.breakpoints.down("lg"));
	const isLightMode = theme.palette.mode === "light";
	const progressColor = theme.palette.info.main;
	const satisfaction = 95;
	const progressSize = isSmallScreen ? 146 : isMediumScreen ? 160 : isLargeScreen ? 170 : 178;
	const iconBubbleSize = progressSize <= 160 ? 42 : progressSize <= 172 ? 46 : 48;
	const iconSize = progressSize <= 160 ? 24 : progressSize <= 172 ? 26 : 28;
	const detailPanelBackground = isLightMode
		? "linear-gradient(145deg, rgba(255, 255, 255, 0.9), rgba(243, 248, 255, 0.8))"
		: "linear-gradient(126.97deg, rgb(6, 11, 40) 28.26%, rgb(10, 14, 35) 91.2%)";

	return (
		<Card sx={{ height: "100%", minHeight: { xs: "294px", md: "316px" } }}>
			<VuiBox display="flex" flexDirection="column">
				<VuiTypography variant="lg" color={isLightMode ? "dark" : "white"} fontWeight="bold" mb="4px">
					Satisfaction Rate
				</VuiTypography>
				<VuiTypography variant="button" color="text" fontWeight="regular" mb="20px">
					From all projects
				</VuiTypography>
				<VuiBox sx={{ alignSelf: "center", justifySelf: "center" }}>
						<AnimatedCircularProgress
							value={satisfaction}
							size={progressSize}
							strokeWidth={8}
							color={progressColor}
						>
						<VuiBox
							sx={{
								display: "flex",
								alignItems: "center",
								justifyContent: "center"
							}}>
								<VuiBox
									sx={{
										background: progressColor,
										transform: "translateY(-50%)",
										width: `${iconBubbleSize}px`,
										height: `${iconBubbleSize}px`,
									borderRadius: "50%",
									display: "flex",
									justifyContent: "center",
									alignItems: "center"
								}}>
								<IoHappy size={`${iconSize}px`} color="#fff" />
							</VuiBox>
						</VuiBox>
					</AnimatedCircularProgress>
				</VuiBox>
          <VuiBox
              sx={{
                width: "84%",
                padding: "12px 16px",
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "row",
                height: "70px",
                mx: "auto",
                borderRadius: "20px",
                  background: detailPanelBackground,
                  border: isLightMode ? "1px solid rgba(148, 163, 184, 0.24)" : "none",
                  transform: "translateY(-54%)",
                  zIndex: 1
                }}>
					<VuiTypography color="text" variant="caption" display="inline-block" fontWeight="regular">
						0%
					</VuiTypography>
						<VuiBox
						flexDirection="column"
						display="flex"
						justifyContent="center"
						alignItems="center"
							sx={{ minWidth: "80px" }}>
							<VuiTypography color={isLightMode ? "dark" : "white"} variant="h3">
								{satisfaction}%
							</VuiTypography>
						<VuiTypography color="text" variant="caption" fontWeight="regular">
							Based on likes
						</VuiTypography>
					</VuiBox>
					<VuiTypography color="text" variant="caption" display="inline-block" fontWeight="regular">
						100%
					</VuiTypography>
				</VuiBox>
			</VuiBox>
		</Card>
	);
};

export default SatisfactionRate;
