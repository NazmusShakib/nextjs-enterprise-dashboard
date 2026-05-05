import { useEffect, useState } from "react";
import { Card, Stack } from '@mui/material';
import { useTheme, type Theme } from "@mui/material/styles";
import VuiBox from 'components/VuiBox';
import VuiTypography from 'components/VuiTypography';
import { FaEllipsisH } from 'react-icons/fa';
import AnimatedCircularProgress from 'components/AnimatedCircularProgress';

function getProgressSize(width: number) {
	if (width >= 1536) return 186;
	if (width >= 1200) return 176;
	if (width >= 900) return 164;
	if (width >= 768) return 156;
	return 148;
}

function ReferralTracking() {
	const theme = useTheme();
	const isLightMode = theme.palette.mode === "light";
	const progressColor = theme.palette.info.main;
	const [progressSize, setProgressSize] = useState(176);
	const cardBackground = isLightMode
		? "linear-gradient(180deg, rgba(255, 255, 255, 0.88), rgba(243, 248, 255, 0.78))"
		: "linear-gradient(127.09deg, rgba(6, 11, 40, 0.94) 19.41%, rgba(10, 14, 35, 0.49) 76.65%)";
	const metricBackground = isLightMode
		? "linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(242, 247, 255, 0.82))"
		: "linear-gradient(126.97deg, rgb(6, 11, 40) 28.26%, rgb(10, 14, 35) 91.2%)";

	useEffect(() => {
		const updateProgressSize = () => setProgressSize(getProgressSize(window.innerWidth));
		updateProgressSize();
		window.addEventListener('resize', updateProgressSize);
		return () => window.removeEventListener('resize', updateProgressSize);
	}, []);

	return (
			<Card
				sx={{
					height: '100%',
					background: cardBackground
				}}>
			<VuiBox sx={{ width: '100%' }}>
				<VuiBox
					display='flex'
					alignItems='center'
					justifyContent='space-between'
					sx={{ width: '100%' }}
					mb='24px'>
						<VuiTypography variant='lg' color={isLightMode ? "dark" : "white"} mr='auto' fontWeight='bold'>
							Referral Tracking
						</VuiTypography>
					<VuiBox
						display='flex'
						justifyContent='center'
						alignItems='center'
							bgColor={isLightMode ? "white" : "#22234B"}
							sx={{
								width: '37px',
								height: '37px',
								cursor: 'pointer',
								borderRadius: '12px',
								border: isLightMode ? "1px solid rgba(148, 163, 184, 0.24)" : "none"
							}}>
							<FaEllipsisH color={progressColor} size='18px' />
						</VuiBox>
					</VuiBox>
				<VuiBox
					display='flex'
					sx={({ breakpoints }: Theme) => ({
						[breakpoints.up('xs')]: {
							flexDirection: 'column',
							gap: '14px',
							justifyContent: 'center',
							alignItems: 'center'
						},
						[breakpoints.up('md')]: {
							flexDirection: 'row',
							gap: '16px',
							justifyContent: 'center',
							alignItems: 'center'
						}
					})}>
					<Stack
						direction='column'
						spacing='14px'
						sx={{
							width: { xs: "100%", md: "188px" },
							maxWidth: { xs: "220px", md: "188px" },
						}}>
						<VuiBox
							display='flex'
							width='188px'
							p='16px 18px'
							flexDirection='column'
								sx={{
									background: metricBackground,
									borderRadius: '20px',
									border: isLightMode ? "1px solid rgba(148, 163, 184, 0.24)" : "none"
							}}>
							<VuiTypography color='text' variant='button' fontWeight='regular' mb='5px'>
								Invited
							</VuiTypography>
								<VuiTypography color={isLightMode ? "dark" : "white"} variant='lg' fontWeight='bold'>
									145 people
								</VuiTypography>
						</VuiBox>
						<VuiBox
							display='flex'
							width='188px'
							p='16px 18px'
							flexDirection='column'
								sx={{
									background: metricBackground,
									borderRadius: '20px',
									border: isLightMode ? "1px solid rgba(148, 163, 184, 0.24)" : "none"
							}}>
							<VuiTypography color='text' variant='button' fontWeight='regular' mb='5px'>
								Bonus
							</VuiTypography>
								<VuiTypography color={isLightMode ? "dark" : "white"} variant='lg' fontWeight='bold'>
									1,465
								</VuiTypography>
						</VuiBox>
					</Stack>
						<VuiBox
							sx={{ mt: 0 }}
						>
							<AnimatedCircularProgress
								value={70}
								size={progressSize}
								strokeWidth={8}
								color={progressColor}
							>
								<VuiBox display='flex' flexDirection='column' justifyContent='center' alignItems='center'>
									<VuiTypography color='text' variant='button' mb='4px'>
										Safety
									</VuiTypography>
									<VuiTypography
										color={isLightMode ? "dark" : "white"}
										variant='h3'
										fontWeight='bold'
										mb='4px'
										sx={({ breakpoints }: Theme) => ({
											[breakpoints.only('xl')]: {
												fontSize: '32px'
											}
										})}>
										9.3
									</VuiTypography>
									<VuiTypography color='text' variant='button'>
										Total Score
									</VuiTypography>
								</VuiBox>
							</AnimatedCircularProgress>
						</VuiBox>
				</VuiBox>
			</VuiBox>
		</Card>
	);
}

export default ReferralTracking;
