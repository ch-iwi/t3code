import type { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
import { withUniwind } from "uniwind";

const ThemedPath = withUniwind(Path);

// fork(ch-iwi): draws the DV³ mark. TRADEMARK.md asks forks to replace T3's wordmark, and
// keeping upstream's name and file means every upstream use of it shows DV³.
export function T3Wordmark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  const aspectRatio = 44 / 20;
  return (
    <Svg
      accessibilityLabel="DV³"
      height={props.height}
      width={props.height * aspectRatio}
      viewBox="0 0 44 20"
    >
      <ThemedPath
        d="M2 2v16h5a8 8 0 0 0 0-16zM19 2l6 16 6-16M36 2h5l-3 3.5a3 3 0 1 1-2.6 4.6"
        color={props.color}
        colorClassName={props.colorClassName}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
