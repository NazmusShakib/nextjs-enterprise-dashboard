import VuiBox from "components/VuiBox";
import type { ReactNode } from "react";

type GradientBorderProps = {
  backgroundImage?: string;
  children?: ReactNode;
  borderRadius?: string | number;
  width?: string | number;
  minWidth?: string | number;
  [key: string]: any;
};

function GradientBorder(props: GradientBorderProps) {
  const { backgroundImage, children, borderRadius, width, minWidth, ...rest } = props;
  return (
    <VuiBox
      padding="2px"
      width={width}
      minWidth={minWidth}
      height="fit-content"
      borderRadius={borderRadius}
      sx={{
        height: "fit-content",
        backgroundImage: backgroundImage
          ? backgroundImage
          : "radial-gradient(94.43% 69.43% at 50% 50%, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)",
      }}
      {...rest}
    >
      {children}
    </VuiBox>
  );
}

export default GradientBorder;
